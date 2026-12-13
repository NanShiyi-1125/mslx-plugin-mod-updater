using Microsoft.AspNetCore.Mvc.ApplicationParts;
using Microsoft.Extensions.DependencyInjection;
using MSLX.Plugin.ModUpdater.Services;
using MSLX.SDK;
using MSLX.SDK.Interfaces;
using MSLX.SDK.Models.Plugins;

[assembly: ApplicationPart("MSLX.Plugin.ModUpdater")]

namespace MSLX.Plugin.ModUpdater;

public class MSLXPluginEntry : IPlugin
{
    public static MSLXPluginEntry Instance { get; private set; } = null!;

    public string Id => "mslx-plugin-mod-updater";
    public string Name => "整合包版本升级";
    public string Description => "把旧版本实例的 mod 按新游戏版本从 Modrinth 重新解析并下载，列出无法自动处理的清单，可选复制存档";
    public string Version => "0.3.0";
    public string Icon => "icon.png";
    public bool HasPublicPages => false;
    public string MinSDKVersion => "1.8.1";
    public string Developer => "NanShiyi";
    public string AuthorUrl => "https://github.com/NanShiyi-1125";
    public string PluginUrl => "https://github.com/NanShiyi-1125/mslx-plugin-mod-updater";
    public PluginMultiNodeSupport SupportsMultiNode => PluginMultiNodeSupport.Supported;

    public IServiceProvider ServiceProvider { get; private set; } = null!;

    public void OnRegisterServices(IServiceCollection services)
    {
        services.AddSingleton(UpdaterConfigService.Instance);
        services.AddSingleton<PluginMigrationService>();
        services.AddSingleton<UpdaterService>();
    }

    public void OnPluginInitialize(IServiceProvider serviceProvider)
    {
        Instance = this;
        ServiceProvider = serviceProvider;

        var dataDir = this.Config().GetDataPath();
        if (!Directory.Exists(dataDir)) Directory.CreateDirectory(dataDir);
    }

    public void OnLoad()
    {
        SDK.MSLX.Logger.Info("[ModUpdater] 整合包版本升级插件已加载");
    }

    public void OnUnload()
    {
        SDK.MSLX.Logger.Info("[ModUpdater] 整合包版本升级插件已卸载");
    }

    public void OnRegisterEndpoints(IEndpointRouteBuilder endpoints)
    {
    }
}
