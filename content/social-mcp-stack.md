# 技术栈与关键事实

`aicodewith-team/aicodewith-social-mcp` 是独立于生图 MCP 的另一只手，通过分仓、分域与独立发版保证协议与排障边界清晰。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/aicodewith-social-mcp`（私有） |
| 语言与运行时 | TypeScript / Cloudflare Worker（无状态） |
| 现网地址 | `https://social-mcp.aicodewith.ai/mcp` |
| 上游网关 | `https://api.aicodewith.ai`（Bearer 原样透传） |
| 鉴权与放行 | 共用网站 OAuth 签发的 `source=mcp` Key（不占 5 把上限），网关按路径放行 |
| 失败特征 | HTTP 200 响应体中也可能包含 `{error}`，不可将 200 直接视为成功 |
| 2026 统计 | 7 次 commit，6 个 PR |

**注意**：不要接到生图 Worker（`mcp.aicodewith.ai`）；合入 `main` 后需单独确认 Worker 发版。
