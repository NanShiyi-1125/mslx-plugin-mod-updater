using System.Net.Http;
using System.Text;
using MSLX.Plugin.ModUpdater.Models;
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
    private readonly ModrinthClient _modrinth = new();

    public UpdaterService(UpdaterConfigService configService, PluginMigrationService migration)
    {
        _configService = configService;
        _migration = migration;
    }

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
                item.Reason = "Modrinth 上找不到（可能来自 CurseForge、GitHub 或本地修改）";
                report.Unresolved.Add(item);
                report.Items.Add(item);
                continue;
            }

            item.ProjectId = (string?)version["project_id"] ?? "";
            item.ProjectTitle = item.ProjectId;

            var latest = await _modrinth.GetLatestVersionAsync(item.ProjectId, config.GameVersion, config.Loader);
            if (latest == null)
            {
                item.Reason = $"没有 {config.GameVersion} / {config.Loader} 的版本";
                report.Unresolved.Add(item);
                report.Items.Add(item);
                continue;
            }

            var picked = ModrinthClient.PickPrimaryFile(latest);
            if (picked == null)
            {
                item.Reason = "版本里没有可用文件";
                report.Unresolved.Add(item);
                report.Items.Add(item);
                continue;
            }

            item.Resolved = true;
            item.TargetVersion = (string?)latest["version_number"] ?? "";
            item.DownloadUrl = picked.Value.Url;
            item.TargetFileName = picked.Value.FileName;
            report.Resolved++;
            report.Items.Add(item);

            await Task.Delay(200);
        }

        report.Messages.Add($"共 {report.TotalMods} 个 mod，可解析 {report.Resolved} 个，待处理 {report.Unresolved.Count} 个。");
        return report;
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
