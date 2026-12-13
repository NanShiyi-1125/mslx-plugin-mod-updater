using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Newtonsoft.Json.Linq;

namespace MSLX.Plugin.ModUpdater.Services;

/// <summary>
/// 极简 Modrinth API 客户端：哈希反查项目 + 按版本/加载器查询可用文件
/// </summary>
public class ModrinthClient
{
    private static readonly HttpClient Http = CreateClient();
    private const string BaseUrl = "https://api.modrinth.com/v2";

    private static HttpClient CreateClient()
    {
        var client = new HttpClient { Timeout = TimeSpan.FromSeconds(30) };
        client.DefaultRequestHeaders.UserAgent.Add(new ProductInfoHeaderValue("MSLX-ModUpdater", "0.1"));
        client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        return client;
    }

    public static string ComputeSha1(string path)
    {
        using var stream = File.OpenRead(path);
        using var sha1 = SHA1.Create();
        var hash = sha1.ComputeHash(stream);
        var builder = new StringBuilder(hash.Length * 2);
        foreach (var b in hash) builder.Append(b.ToString("x2"));
        return builder.ToString();
    }

    /// <summary>
    /// 批量用 SHA1 反查版本信息，返回 hash -> version 对象
    /// </summary>
    public async Task<Dictionary<string, JObject>> LookupHashesAsync(IReadOnlyList<string> hashes)
    {
        var result = new Dictionary<string, JObject>(StringComparer.OrdinalIgnoreCase);
        if (hashes.Count == 0) return result;

        foreach (var chunk in hashes.Chunk(80))
        {
            var body = JsonSerializer.Serialize(new
            {
                hashes = chunk,
                algorithm = "sha1"
            });

            using var content = new StringContent(body, Encoding.UTF8, "application/json");
            using var response = await Http.PostAsync($"{BaseUrl}/version_files", content);
            if (!response.IsSuccessStatusCode)
            {
                SDK.MSLX.Logger.Warn($"[ModUpdater] Modrinth 哈希查询失败：{(int)response.StatusCode}");
                continue;
            }

            var json = JObject.Parse(await response.Content.ReadAsStringAsync());
            foreach (var prop in json.Properties())
            {
                if (prop.Value is JObject version) result[prop.Name] = version;
            }

            await Task.Delay(250);
        }

        return result;
    }

    /// <summary>
    /// 查询项目在指定游戏版本与加载器下的版本列表，按发布时间取最新
    /// </summary>
    public async Task<JObject?> GetLatestVersionAsync(string projectId, string gameVersion, string loader)
    {
        var url = $"{BaseUrl}/project/{Uri.EscapeDataString(projectId)}/version" +
                  $"?game_versions=[%22{Uri.EscapeDataString(gameVersion)}%22]&loaders=[%22{Uri.EscapeDataString(loader)}%22]";

        using var response = await Http.GetAsync(url);
        if (!response.IsSuccessStatusCode)
        {
            SDK.MSLX.Logger.Warn($"[ModUpdater] 项目 {projectId} 版本查询失败：{(int)response.StatusCode}");
            return null;
        }

        if (JArray.Parse(await response.Content.ReadAsStringAsync()) is not { Count: > 0 } list)
        {
            return null;
        }

        return list
            .OfType<JObject>()
            .OrderByDescending(x => (string?)x["date_published"] ?? "")
            .FirstOrDefault();
    }

    public static (string Url, string FileName)? PickPrimaryFile(JObject version)
    {
        if (version["files"] is not JArray files || files.Count == 0) return null;

        var primary = files.OfType<JObject>().FirstOrDefault(f => (bool?)f["primary"] == true)
                      ?? files.OfType<JObject>().First();

        var url = (string?)primary["url"];
        var name = (string?)primary["filename"];
        if (string.IsNullOrWhiteSpace(url) || string.IsNullOrWhiteSpace(name)) return null;

        return (url, name);
    }
}
