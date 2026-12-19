# 技术栈与关键事实

`aicodewith-team/aicodewith-image-mcp` 将协议适配放在 Cloudflare 边缘，而把账本留在网关、文件留在 R2、模型名单留在 `ai_models`，保持边缘节点完全无状态。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/aicodewith-image-mcp`（私有） |
| 语言与运行时 | TypeScript / Cloudflare Worker（无状态） |
| 现网地址 | `https://mcp.aicodewith.ai/mcp` |
| 上游网关 | `https://api.aicodewith.ai`（Bearer 原样透传） |
| 鉴权机制 | 网站 OAuth 签发 `source=mcp` 专用 Key（不占 5 把上限） |
| 参数校验 | 通往上游 BeatAPI 的参数，以 `ai_models` 为真源；未知键直接拒绝并提示 |
| 参考图字段 | `reference_images`（角色参考）与 `images`（首尾帧），互斥不可同发 |
| 文件上传 | 生产 R2 `mcp_upload/`（与 `user_upload/`、`api_upload/` 隔离） |
| 参考图上限 | 按模型区分（`seedance-2.5` = 30，`happywan` = 50）；片长上下限读 `video_studio.n` |
| 日志系统 | SLS `aicodewith_agent`（过滤条件 `agent_kind: mcp`） |
| 2026 统计 | 23 次 commit，13 个 PR |

**注意**：无状态是刻意设计——边缘不记录会话也不保存 Key；合入 `main` 后需手动确认 Worker 发版，切勿与社媒 MCP 混接域名。
