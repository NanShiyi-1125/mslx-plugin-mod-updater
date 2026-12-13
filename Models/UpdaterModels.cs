namespace MSLX.Plugin.ModUpdater.Models;

public class UpdaterConfig
{
    /// <summary>旧版本实例（如 26.3），作为 mod 与存档来源</summary>
    public uint SourceServerId { get; set; }

    /// <summary>新版本实例（如 26.4），作为目标</summary>
    public uint TargetServerId { get; set; }

    /// <summary>目标游戏版本，如 26.4</summary>
    public string GameVersion { get; set; } = "26.4";

    /// <summary>加载器类型：fabric / neoforge / forge / quilt</summary>
    public string Loader { get; set; } = "fabric";

    /// <summary>是否把旧存档复制到新实例</summary>
    public bool CopyWorlds { get; set; } = true;

    /// <summary>目标实例已有同名存档时是否覆盖</summary>
    public bool OverwriteWorld { get; set; } = false;

    /// <summary>目标 mods 已有同名文件时是否覆盖</summary>
    public bool OverwriteMods { get; set; } = true;

    /// <summary>迁移白名单插件的实例配置与审计记录</summary>
    public bool MigrateWhitelist { get; set; } = true;

    /// <summary>迁移群服互通插件的实例配置</summary>
    public bool MigrateBridge { get; set; } = true;

    /// <summary>复制白名单、OP、封禁等根目录 json</summary>
    public bool CopyServerJson { get; set; } = true;

    /// <summary>哈希无法匹配时，按文件名在资源中心搜索同名项目</summary>
    public bool FuzzyMatchByName { get; set; } = true;
}

public class ModResolution
{
    public string FileName { get; set; } = "";
    public string Sha1 { get; set; } = "";
    public string ProjectId { get; set; } = "";
    public string ProjectTitle { get; set; } = "";
    public string TargetVersion { get; set; } = "";
    public string DownloadUrl { get; set; } = "";
    public string TargetFileName { get; set; } = "";
    public bool Resolved { get; set; }
    public string Reason { get; set; } = "";
}

public class UpgradeReport
{
    public int TotalMods { get; set; }
    public int Resolved { get; set; }
    public int Downloaded { get; set; }
    public int Skipped { get; set; }
    public List<ModResolution> Items { get; set; } = new();
    public List<ModResolution> Unresolved { get; set; } = new();
    public List<string> Messages { get; set; } = new();
    public bool WorldsCopied { get; set; }
    public List<string> CopiedWorlds { get; set; } = new();
}
