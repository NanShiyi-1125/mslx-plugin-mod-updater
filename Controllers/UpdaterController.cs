using Microsoft.AspNetCore.Mvc;
using MSLX.Plugin.ModUpdater.Models;
using MSLX.Plugin.ModUpdater.Services;

namespace MSLX.Plugin.ModUpdater.Controllers;

[ApiController]
[Route("api/plugin/mslx-plugin-mod-updater/updater")]
public class UpdaterController : ControllerBase
{
    private readonly UpdaterConfigService _configService;
    private readonly UpdaterService _updater;

    public UpdaterController(UpdaterConfigService configService, UpdaterService updater)
    {
        _configService = configService;
        _updater = updater;
    }

    [HttpGet("config")]
    public IActionResult GetConfig()
    {
        try
        {
            return Ok(new { code = 200, data = _configService.GetConfig(), message = "获取成功" });
        }
        catch (Exception ex)
        {
            return BadRequest(new { code = 400, message = ex.Message });
        }
    }

    [HttpPost("config")]
    public IActionResult SaveConfig([FromBody] UpdaterConfig config)
    {
        try
        {
            _configService.SaveConfig(config);
            return Ok(new { code = 200, message = "配置已保存" });
        }
        catch (Exception ex)
        {
            return BadRequest(new { code = 400, message = ex.Message });
        }
    }

    /// <summary>只扫描，不下载</summary>
    [HttpPost("scan")]
    public async Task<IActionResult> Scan()
    {
        try
        {
            var report = await _updater.ScanAsync();
            return Ok(new { code = 200, data = report, message = "扫描完成" });
        }
        catch (Exception ex)
        {
            return BadRequest(new { code = 400, message = ex.Message });
        }
    }

    /// <summary>扫描并下载可解析的 mod，同时按配置复制存档</summary>
    [HttpPost("apply")]
    public async Task<IActionResult> Apply([FromQuery] bool copyWorlds = true)
    {
        try
        {
            var report = await _updater.ApplyAsync(copyWorlds);
            return Ok(new { code = 200, data = report, message = "处理完成" });
        }
        catch (Exception ex)
        {
            return BadRequest(new { code = 400, message = ex.Message });
        }
    }
}
