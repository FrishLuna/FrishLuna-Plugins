# FrishLuna 插件仓库

FrishLuna 的插件索引与示例插件源码。插件市场直接读取本仓库根目录的 `index.json`。

## 目录结构

```
index.json                              插件索引
plugins/<插件标识>/                      插件源码
  package.json                          插件清单
  index.mjs                             插件入口
  webui/                                可选的扩展页面
```

## 插件清单

`package.json` 至少包含以下字段：

| 字段 | 说明 |
| --- | --- |
| `name` | 插件唯一标识，小写字母、数字、点、横线、下划线 |
| `version` | 版本号 |
| `description` | 简介 |
| `author` | 作者 |
| `main` | 入口文件，默认 `index.mjs` |
| `icon` | 可选，图标地址 |

## 插件入口

入口文件导出生命周期函数，均为可选：

```js
export async function plugin_init (ctx) {}
export async function plugin_onmessage (ctx, event) {}
export async function plugin_onevent (ctx, event) {}
export async function plugin_on_config_change (ctx, key, value, config) {}
export async function plugin_cleanup (ctx) {}
```

`ctx` 提供：

| 属性 | 说明 |
| --- | --- |
| `logger` | `debug` / `info` / `warn` / `error`，输出到面板日志 |
| `actions.call(action, params)` | 调用 OneBot 动作，返回解析后的数据 |
| `router.get/post/put/delete(path, fn)` | 注册扩展接口，挂载在 `/api/plugins/ext/<插件标识>/<path>` |
| `router.page({ path, title, icon, htmlFile })` | 注册扩展页面，显示在已安装插件卡片上 |
| `config.setSchema(items)` / `get()` / `set(patch)` | 声明配置项并读写，保存在插件数据目录 |
| `events.on(name, fn)` | 订阅指定事件类型 |
| `pluginName` / `pluginPath` / `dataPath` / `configPath` | 插件标识与路径 |
| `getPluginExports(id)` | 读取其他已加载插件的导出 |

配置项字段：`key`、`label`、`type`（`text` / `number` / `boolean` / `select` / `textarea` / `note`）、`default`、`description`、`options`。

## 发布插件

1. 按上述结构编写插件，把目录放进 `plugins/`。
2. 打包成 zip，确保压缩包内是插件目录本身（或根目录直接是 `package.json`）。
3. 在 GitHub 发布 Release，把 zip 作为资源上传。
4. 在 `index.json` 的 `plugins` 数组里追加条目并提交：

```json
{
  "id": "frishluna-plugin-demo",
  "name": "示例插件",
  "version": "1.0.0",
  "description": "演示插件配置、消息监听与扩展接口",
  "author": "FrishLuna",
  "homepage": "https://github.com/FrishLuna/FrishLuna-Plugins",
  "downloadUrl": "https://github.com/FrishLuna/FrishLuna-Plugins/releases/download/v1.0.0/frishluna-plugin-demo.zip",
  "tags": ["示例"],
  "category": "工具",
  "minVersion": "1.0.0",
  "readme": "插件说明，支持标题、加粗、行内代码和列表"
}
```

`downloadUrl` 必须是可以直接下载 zip 的地址；插件标识需与 zip 内 `package.json` 的 `name` 一致。

## 安全提示

插件在面板进程内运行，拥有与本机 Node 进程相同的权限。安装前请确认来源可信，并阅读插件源码。
