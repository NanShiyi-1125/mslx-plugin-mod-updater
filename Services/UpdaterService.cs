using System.Net.Http;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.Extensions.DependencyInjection;
using MSLX.Plugin.ModUpdater.Models;
using MSLX.SDK.IServices;
using MSLX.SDK.Models.Resources;
using Newtonsoft.Json.Linq;

namespace MSLX.Plugin.ModUpdater.Services;

/// <summary>
/// 整合包版本升级：扫旧实例 mods，按 Modrinth 反查并下载目标版本，可选复制存档
/// </summary>
public class UpdaterService
{
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromMinutes(5) };
    private readonly UpdaterConfigService _configService;
    private readonly PluginMigrationService _migration;
    private readonly IServiceProvider _services;
    private readonly ModrinthClient _modrinth = new();
    private static readonly Regex VersionSuffix = new(@"[-_+ ]?(v?\d+(\.\d+){1,4}[^ ]*)$", RegexOptions.IgnoreCase);

    public UpdaterService(UpdaterConfigService configService, PluginMigrationService migration, IServiceProvider services)
    {
        _configService = configService;
        _migration = migration;
        _services = services;
    }

    private IUnifiedResourceService? Resources => _services.GetService<IUnifiedResourceService>();

    private static string? GetBase(uint serverId)
    {
        var server = SDK.MSLX.Config.Servers.GetServer(serverId);
        return server?.Base;
    }

    public async Task<UpgradeReport> ScanAsync()
    {
        var config = _configService.GetConfig();
        var report = new UpgradeReport();

        var sourceBase = GetBase(config.SourceServerId);
        var targetBase = GetBase(config.TargetServerId);
        if (sourceBase == null || targetBase == null)
        {
            report.Messages.Add("实例不存在，请检查源实例与目标实例。");
            return report;
        }

        var sourceMods = Path.Combine(sourceBase, "mods");
        if (!Directory.Exists(sourceMods))
        {
            report.Messages.Add("源实例没有 mods 目录。");
            return report;
        }

        var jars = Directory.GetFiles(sourceMods, "*.jar", SearchOption.TopDirectoryOnly);
        report.TotalMods = jars.Length;

        var hashes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var jar in jars)
        {
            try
            {
                hashes[Path.GetFileName(jar)] = ModrinthClient.ComputeSha1(jar);
            }
            catch (Exception ex)
            {
                report.Messages.Add($"{Path.GetFileName(jar)} 读取失败：{ex.Message}");
            }
        }

        var lookup = await _modrinth.LookupHashesAsync(hashes.Values.Distinct().ToList());

        foreach (var (fileName, sha1) in hashes)
        {
            var item = new ModResolution { FileName = fileName, Sha1 = sha1 };

            if (!lookup.TryGetValue(sha1, out var version))
            {
                // 哈希查不到时，按文件名在资源中心搜同名项目（覆盖 CurseForge 来源）
                var byName = config.FuzzyMatchByName ? await SearchByNameAsync(fileName, config.GameVersion, config.Loader) : null;
                if (byName == null)
                {
                    item.Reason = "Modrinth 哈希未命中，按文件名也没找到同名项目";
                    report.Unresolved.Add(item);
                    report.Items.Add(item);
                    continue;
                }

                item.ProjectId = byName.Value.Id;
                item.ProjectTitle = byName.Value.Name;
                item.Reason = "按文件名匹配";

                var fuzzy = await ResolveTargetAsync(item.ProjectId, config.GameVersion, config.Loader);
                if (fuzzy == null)
                {
                    item.Reason = $"按名称匹配到了，但没有 {config.GameVersion} / {config.Loader} 的版本";
                    report.Unresolved.Add(item);
                    report.Items.Add(item);
                    continue;
                }

                item.Resolved = true;
                item.TargetVersion = fuzzy.Value.Version;
                item.DownloadUrl = fuzzy.Value.Url;
                item.TargetFileName = fuzzy.Value.FileName;
                report.Resolved++;
                report.Items.Add(item);
                await Task.Delay(150);
                continue;
            }

            item.ProjectId = (string?)version["project_id"] ?? "";
            item.ProjectTitle = item.ProjectId;

            var resolved = await ResolveTargetAsync(item.ProjectId, config.GameVersion, config.Loader);
            if (resolved == null)
            {
                item.Reason = $"没有 {config.GameVersion} / {config.Loader} 的版本";
                report.Unresolved.Add(item);
                report.Items.Add(item);
                continue;
            }

            item.Resolved = true;
            item.TargetVersion = resolved.Value.Version;
            item.DownloadUrl = resolved.Value.Url;
            item.TargetFileName = resolved.Value.FileName;
            report.Resolved++;
            report.Items.Add(item);

            await Task.Delay(150);
        }

        report.Messages.Add($"共 {report.TotalMods} 个 mod，可解析 {report.Resolved} 个，待处理 {report.Unresolved.Count} 个。");
        return report;
    }

    /// <summary>
    /// 去掉版本号后按名字在资源中心搜索，只接受名称完全一致的候选
    /// </summary>
    private async Task<(string Id, string Name)?> SearchByNameAsync(string fileName, string gameVersion, string loader)
    {
        var resources = Resources;
        if (resources == null) return null;

        var baseName = Path.GetFileNameWithoutExtension(fileName);
        var query = VersionSuffix.Replace(baseName, "").Replace('_', ' ').Trim();
        if (query.Length < 3) return null;

        try
        {
            var result = await resources.SearchAsync(new ResourceSearchFilter
            {
                Query = query,
                Type = ResourceType.Mod,
                GameVersion = gameVersion,
                GameLoaders = new List<string> { loader },
                Limit = 8,
                UseMirror = true
            });

            var target = result?.Items?
                .FirstOrDefault(x => Normalize(x.Name) == Normalize(query));

            return target == null ? null : (target.Id, target.Name ?? query);
        }
        catch (Exception ex)
        {
            SDK.MSLX.Logger.Warn($"[ModUpdater] 按名称搜索 {query} 失败：{ex.Message}");
            return null;
        }
    }

    private static string Normalize(string? value)
        => new string((value ?? "").Where(char.IsLetterOrDigit).ToArray()).ToLowerInvariant();

    /// <summary>
    /// 优先走面板资源中心查询版本（同时覆盖 Modrinth 与 CurseForge 镜像），失败再回退 Modrinth API
    /// </summary>
    private async Task<(string Version, string Url, string FileName)?> ResolveTargetAsync(string projectId, string gameVersion, string loader)
    {
        var resources = Resources;
        if (resources != null)
        {
            try
            {
                var versions = await resources.GetVersionsAsync(projectId, ResourceProviderType.Modrinth, gameVersion, loader, false);
                if (versions != null)
                {
                    var picked = versions.FirstOrDefault(v => !string.IsNullOrWhiteSpace(v.DownloadUrl));
                    if (picked != null)
                    {
                        return (picked.VersionNumber ?? picked.Name ?? "", picked.DownloadUrl, picked.Filename ?? "");
                    }
                }
            }
            catch (Exception ex)
            {
                SDK.MSLX.Logger.Warn($"[ModUpdater] 资源中心查询 {projectId} 失败：{ex.Message}");
            }
        }

        var latest = await _modrinth.GetLatestVersionAsync(projectId, gameVersion, loader);
        if (latest == null) return null;

        var file = ModrinthClient.PickPrimaryFile(latest);
        if (file == null) return null;

        return ((string?)latest["version_number"] ?? "", file.Value.Url, file.Value.FileName);
    }

    public async Task<UpgradeReport> ApplyAsync(bool copyWorlds)
    {
        var report = await ScanAsync();
        var config = _configService.GetConfig();
        var targetBase = GetBase(config.TargetServerId);
        if (targetBase == null) return report;

        var targetMods = Path.Combine(targetBase, "mods");
        Directory.CreateDirectory(targetMods);

        foreach (var item in report.Items.Where(x => x.Resolved))
        {
            var dest = Path.Combine(targetMods, item.TargetFileName);
            try
            {
                if (File.Exists(dest) && !config.OverwriteMods)
                {
                    report.Skipped++;
                    continue;
                }

                if (File.Exists(dest))
                {
                    var stale = item.FileName;
                    if (!string.Equals(stale, item.TargetFileName, StringComparison.OrdinalIgnoreCase) &&
                        File.Exists(Path.Combine(targetMods, stale)))
                    {
                        File.Delete(Path.Combine(targetMods, stale));
                    }
                }

                var bytes = await Http.GetByteArrayAsync(item.DownloadUrl);
                await File.WriteAllBytesAsync(dest, bytes);
                report.Downloaded++;
            }
            catch (Exception ex)
            {
                item.Resolved = false;
                item.Reason = $"下载失败：{ex.Message}";
                report.Unresolved.Add(item);
            }
        }

        WriteUnresolved(report, targetBase);

        if (copyWorlds && config.CopyWorlds)
        {
            CopyWorlds(report, config);
        }

        // 把周边插件的实例配置一并搬过去
        if (config.MigrateWhitelist)
        {
            report.Messages.AddRange(_migration.MigrateWhitelist(config.SourceServerId, config.TargetServerId));
        }

        if (config.MigrateBridge)
        {
            report.Messages.AddRange(_migration.MigrateBridge(config.SourceServerId, config.TargetServerId));
        }

        if (config.CopyServerJson)
        {
            var sourceBasePath = GetBase(config.SourceServerId);
            if (sourceBasePath != null)
            {
                report.Messages.AddRange(_migration.CopyServerJson(sourceBasePath, targetBase));
            }
        }

        return report;
    }

    private static void WriteUnresolved(UpgradeReport report, string targetBase)
    {
        try
        {
            var path = Path.Combine(targetBase, "mod-upgrade-unresolved.txt");
            var text = new StringBuilder();
            text.AppendLine($"# 无法自动处理的 mod（{DateTime.Now:yyyy-MM-dd HH:mm}）");
            text.AppendLine($"# 共 {report.Unresolved.Count} 个");
            text.AppendLine();

            foreach (var item in report.Unresolved)
            {
                text.AppendLine($"{item.FileName}");
                text.AppendLine($"  原因: {(string.IsNullOrWhiteSpace(item.Reason) ? "未知" : item.Reason)}");
                if (!string.IsNullOrWhiteSpace(item.Sha1)) text.AppendLine($"  SHA1: {item.Sha1}");
                text.AppendLine();
            }

            File.WriteAllText(path, text.ToString());
        }
        catch (Exception ex)
        {
            report.Messages.Add($"写入清单失败：{ex.Message}");
        }
    }

    private void CopyWorlds(UpgradeReport report, UpdaterConfig config)
    {
        var sourceBase = GetBase(config.SourceServerId);
        var targetBase = GetBase(config.TargetServerId);
        if (sourceBase == null || targetBase == null) return;

        var worlds = Directory.GetDirectories(sourceBase)
            .Where(dir =>
            {
                var name = Path.GetFileName(dir);
                return name == "world" || name.StartsWith("world_", StringComparison.OrdinalIgnoreCase);
            })
            .ToList();

        foreach (var world in worlds)
        {
            var name = Path.GetFileName(world);
            var dest = Path.Combine(targetBase, name);

            try
            {
                if (Directory.Exists(dest))
                {
                    if (!config.OverwriteWorld)
                    {
                        report.Messages.Add($"存档 {name} 已存在，按配置跳过。");
                        continue;
                    }

                    Directory.Delete(dest, recursive: true);
                }

                CopyDirectory(world, dest);
                report.CopiedWorlds.Add(name);
            }
            catch (Exception ex)
            {
                report.Messages.Add($"复制存档 {name} 失败：{ex.Message}");
            }
        }

        report.WorldsCopied = report.CopiedWorlds.Count > 0;
    }

    private static void CopyDirectory(string source, string dest)
    {
        Directory.CreateDirectory(dest);

        foreach (var file in Directory.GetFiles(source))
        {
            File.Copy(file, Path.Combine(dest, Path.GetFileName(file)), overwrite: true);
        }

        foreach (var dir in Directory.GetDirectories(source))
        {
            CopyDirectory(dir, Path.Combine(dest, Path.GetFileName(dir)));
        }
    }
}
