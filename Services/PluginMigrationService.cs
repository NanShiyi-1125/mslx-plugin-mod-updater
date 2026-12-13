using System.Text.Encodings.Web;
using System.Text.Json;
using Newtonsoft.Json.Linq;

namespace MSLX.Plugin.ModUpdater.Services;

/// <summary>
/// 把白名单插件与群服互通插件的实例配置从旧实例搬到新实例
/// </summary>
public class PluginMigrationService
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    public List<string> MigrateWhitelist(uint oldId, uint newId)
    {
        var messages = new List<string>();
        try
        {
            var bridge = SDK.MSLX.Config.GetPluginConfig("mslx-plugin-qq-whitelist");
            if (bridge == null)
            {
                messages.Add("白名单插件未安装，跳过。");
                return messages;
            }

            var root = bridge.ReadConfig() ?? new JObject();
            var container = root["Instances"] as JObject;
            if (container == null)
            {
                messages.Add("白名单插件没有实例配置，跳过。");
                return messages;
            }

            if (container[oldId.ToString()] is not JObject item)
            {
                messages.Add($"白名单插件里没有实例 {oldId} 的配置，跳过。");
                return messages;
            }

            var moved = (JObject)item.DeepClone();
            moved["ServerId"] = newId;
            moved["serverId"] = newId;
            container[newId.ToString()] = moved;
            container.Remove(oldId.ToString());
            bridge.WriteConfig(root);

            messages.Add($"白名单配置已从实例 {oldId} 迁移到 {newId}。");
            messages.AddRange(MigrateWhitelistRecords(bridge, oldId, newId));
        }
        catch (Exception ex)
        {
            messages.Add($"白名单迁移失败：{ex.Message}");
        }

        return messages;
    }

    private static List<string> MigrateWhitelistRecords(MSLX.SDK.Interfaces.IPluginConfigBridge bridge, uint oldId, uint newId)
    {
        var messages = new List<string>();
        try
        {
            var dataPath = bridge.GetDataPath();
            var recordsPath = Path.Combine(dataPath, "records.json");
            if (!File.Exists(recordsPath))
            {
                messages.Add("白名单没有审计记录，跳过记录迁移。");
                return messages;
            }

            var list = JsonSerializer.Deserialize<List<WhitelistRecordLite>>(File.ReadAllText(recordsPath), JsonOptions) ?? new();
            var count = 0;
            foreach (var record in list.Where(r => r.ServerId == oldId))
            {
                record.ServerId = newId;
                count++;
            }

            File.WriteAllText(recordsPath, JsonSerializer.Serialize(list, JsonOptions));
            messages.Add($"白名单记录迁移 {count} 条。");
        }
        catch (Exception ex)
        {
            messages.Add($"白名单记录迁移失败：{ex.Message}");
        }

        return messages;
    }

    public List<string> MigrateBridge(uint oldId, uint newId)
    {
        var messages = new List<string>();
        try
        {
            var bridge = SDK.MSLX.Config.GetPluginConfig("mslx-plugin-qq-minecraft-bridge");
            if (bridge == null)
            {
                messages.Add("群服互通插件未安装，跳过。");
                return messages;
            }

            var root = bridge.ReadConfig() ?? new JObject();
            var container = root["Instances"] as JObject;
            if (container == null)
            {
                messages.Add("群服互通没有实例配置，跳过。");
                return messages;
            }

            if (container[oldId.ToString()] is not JObject item)
            {
                messages.Add($"群服互通里没有实例 {oldId} 的配置，跳过。");
                return messages;
            }

            var moved = (JObject)item.DeepClone();
            moved["ServerId"] = newId;
            moved["serverId"] = newId;
            container[newId.ToString()] = moved;
            container.Remove(oldId.ToString());
            bridge.WriteConfig(root);

            messages.Add($"群服互通配置已从实例 {oldId} 迁移到 {newId}（群号、模板、审核开关一并保留）。");
        }
        catch (Exception ex)
        {
            messages.Add($"群服互通迁移失败：{ex.Message}");
        }

        return messages;
    }

    /// <summary>
    /// 复制服务端根目录下与权限相关的 json（白名单、OP、封禁、用户缓存）
    /// </summary>
    public List<string> CopyServerJson(string sourceBase, string targetBase)
    {
        var messages = new List<string>();
        var files = new[] { "whitelist.json", "ops.json", "banned-players.json", "banned-ips.json", "usercache.json" };

        foreach (var name in files)
        {
            var src = Path.Combine(sourceBase, name);
            if (!File.Exists(src)) continue;

            try
            {
                File.Copy(src, Path.Combine(targetBase, name), overwrite: true);
                messages.Add($"已复制 {name}");
            }
            catch (Exception ex)
            {
                messages.Add($"复制 {name} 失败：{ex.Message}");
            }
        }

        return messages;
    }

    private class WhitelistRecordLite
    {
        public string Id { get; set; } = "";
        public uint ServerId { get; set; }
        public string Qq { get; set; } = "";
        public string PlayerName { get; set; } = "";
        public string PlayerUuid { get; set; } = "";
        public DateTime CreatedAt { get; set; }
        public string ClientIp { get; set; } = "";
        public string Status { get; set; } = "Active";
        public int AppliedMode { get; set; }
        public bool IsOnlineAccount { get; set; } = true;
        public string ReviewToken { get; set; } = "";
        public DateTime? ReviewRequestedAt { get; set; }
        public string RejectReason { get; set; } = "";
    }
}
