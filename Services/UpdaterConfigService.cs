using System.Text.Encodings.Web;
using System.Text.Json;
using MSLX.Plugin.ModUpdater.Models;
using Newtonsoft.Json.Linq;

namespace MSLX.Plugin.ModUpdater.Services;

public class UpdaterConfigService
{
    private static UpdaterConfigService? _instance;
    public static UpdaterConfigService Instance => _instance ??= new UpdaterConfigService();

    private readonly object _lock = new();
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    private static MSLX.SDK.Interfaces.IPluginConfigBridge GetBridge()
        => SDK.MSLX.Config.GetPluginConfig("mslx-plugin-mod-updater");

    private JObject GetRoot()
    {
        try { return GetBridge()?.ReadConfig() ?? new JObject(); }
        catch { return new JObject(); }
    }

    public UpdaterConfig GetConfig()
    {
        lock (_lock)
        {
            try
            {
                var root = GetRoot();
                if (root.TryGetValue("Updater", StringComparison.OrdinalIgnoreCase, out var token) && token is JObject obj)
                {
                    return obj.ToObject<UpdaterConfig>() ?? new UpdaterConfig();
                }
            }
            catch (Exception ex)
            {
                SDK.MSLX.Logger.Error($"[ModUpdater] 读取配置失败: {ex.Message}");
            }

            return new UpdaterConfig();
        }
    }

    public void SaveConfig(UpdaterConfig config)
    {
        lock (_lock)
        {
            var root = GetRoot();
            var current = GetConfig();
            current.SourceServerId = config.SourceServerId;
            current.TargetServerId = config.TargetServerId;
            current.GameVersion = string.IsNullOrWhiteSpace(config.GameVersion) ? "26.4" : config.GameVersion.Trim();
            current.Loader = string.IsNullOrWhiteSpace(config.Loader) ? "fabric" : config.Loader.Trim().ToLowerInvariant();
            current.CopyWorlds = config.CopyWorlds;
            current.OverwriteWorld = config.OverwriteWorld;
            current.OverwriteMods = config.OverwriteMods;
            current.MigrateWhitelist = config.MigrateWhitelist;
            current.MigrateBridge = config.MigrateBridge;
            current.CopyServerJson = config.CopyServerJson;
            current.FuzzyMatchByName = config.FuzzyMatchByName;

            root["Updater"] = JObject.FromObject(current);
            GetBridge()?.WriteConfig(root);
        }
    }
}
