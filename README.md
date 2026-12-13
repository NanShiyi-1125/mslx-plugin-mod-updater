# MSLX 整合包版本升级插件

把旧版本实例（例如 26.3）的 mod 按目标游戏版本（例如 26.4）重新解析并下载到新实例，列出无法自动处理的 mod，可选把存档一起复制过去。

- **插件 ID**：`mslx-plugin-mod-updater`
- **程序集**：`MSLX.Plugin.ModUpdater`
- **最低 SDK**：1.8.1

## 工作方式

1. 扫描旧实例 `mods/*.jar`，逐个计算 SHA1。
2. 用 Modrinth 的 `version_files` 接口按哈希反查项目。
3. 按目标游戏版本 + 加载器查询该项目的版本列表，取最新一条。
4. 下载主文件到新实例 `mods/`，同名文件按配置覆盖。
5. 无法解析的写入新实例根目录 `mod-upgrade-unresolved.txt`。
6. 可选复制 `world`、`world_*` 到新实例。

## 限制

- 只认 Modrinth 上有的项目。CurseForge、GitHub 直发的 jar，或改过的 jar 无法反查，会进清单。
- 某些 mod 在目标版本没有发布，也会进清单。
- 不会自动判断 mod 之间的替代关系（比如某个 mod 在 26.4 被拆分或合并）。

## 使用

1. 新建目标实例并装好对应版本的 Fabric/NeoForge 服务端。
2. 在实例设置的「版本升级」页填旧实例 ID、新实例 ID、游戏版本、加载器。
3. 先点「只扫描」看清单，确认后点「下载并复制存档」。

## 构建

```bash
dotnet restore
dotnet build -c Release

cd Frontend
npm install --legacy-peer-deps
npm run build
```
