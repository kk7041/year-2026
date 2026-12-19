# 项目概览

`aicodewith-team/aicodewith-image-mcp`（私有仓库，TypeScript，2026 年共 23 次 commit、13 个 PR）是一个运行在 Cloudflare 上的无状态 Worker，现网地址为 `https://mcp.aicodewith.ai/mcp`。

## 为什么需要它

Studio 网页端需要为用户提供生图与视频生成能力，但浏览器无法直接连接 MCP 协议，控制台服务也难以承受本地大文件上传和长耗时生成任务。因此，这个 Worker 充当 Agent、CLI 与网页 Studio 之间的无状态协议适配层：

- 接收客户端请求，将用户的 `sk-acw-` API Key 作为 Bearer Token 原样透传给上游网关 `https://api.aicodewith.ai`。
- Worker 本身**不保存 Key、不打印 Key、也不处理计费**，所有扣费与账本记录均以网关及 Postgres 数据库为准。

## 鉴权与域名隔离

OAuth 授权流程在产品网站完成，授权后会签发一把 `source=mcp` 的专用 Key，且不占用用户常规的 5 把 API Key 上限。Worker 仅负责声明自身资源身份。

接入时务必核对域名：生图 MCP 走 `https://mcp.aicodewith.ai/mcp`，切勿误接为社媒 MCP 的域名，否则虽然能拉取到工具列表，实际调用却会完全错位。

## 目录驱动与参数校验

模型与参数以数据库 `ai_models` 表为唯一真源——这也是「第一个版本就不能硬编码」的直接体现。生图/生视频统一走上游 BeatAPI，它能受理哪些参数键完全由模型卡片配置决定：

- **未知参数直接拒绝**：遇到目录中不存在的参数键，MCP 会直接拒收并返回人能看懂的提示文案，既不能静默丢弃（否则用户会误以为模型忽略了指令），也不能原样塞给上游（否则上游返回英文报错，客服难以排查）。
- **参考图字段严格互斥**：角色参考图使用 `reference_images`，首尾帧控制使用 `images`。两者在协议上不是同一字段的别名，同时传入会直接报错拦截，帮助调用方立刻发现抄错的字段。
- **参考图上限按模型配置**：不同模型能收的参考图张数不同（例如 `seedance-2.5` 为 30，而 `happywan` 为 50），不能全局写死成一个数；片长的合法范围则读模型目录 `video_studio.n` 的 min/max。

2026 年 11 月该服务正式接入 Studio。每次修改模型卡片后，需同步核对 MCP 的 `list_models` 输出。

## 上传链路与日志排障

本地参考图上传复用 dashboard 生产环境的 Cloudflare R2 存储桶，但按来源严格隔离前缀：

- MCP 本地上传：`mcp_upload/`
- 网站登录用户上传：`user_upload/`
- 第三方预签名上传：`api_upload/`

三条上传链路分开后，CLI 不会挤占控制台上传入口，网站也不会误打网关文件口，避免第一次出图就卡在上传环节。

运行日志与 Agent Chat 共用 SLS 日志库 `aicodewith_agent`，排查生图 MCP 问题时通过 `agent_kind: mcp` 过滤即可，不会与普通对话混杂。此外，代码合入 `main` 分支不代表 Worker 已自动发版（未配置 cibot 自动推送），合并后需单独确认发布。
