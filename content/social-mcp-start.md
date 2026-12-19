# 快速上手与使用规范

使用 `aicodewith-team/aicodewith-social-mcp` 时，请留意以下接入与排障要点：

## 1. 接入域名

- 社媒 MCP 对外地址为 `https://social-mcp.aicodewith.ai/mcp`。
- 请勿与生图 MCP（`https://mcp.aicodewith.ai/mcp`）混接，接反后工具名单虽仍在，实际行为会完全错位。

## 2. 鉴权与路径权限

- OAuth 授权在产品网站完成，与生图 MCP 共用 `source=mcp` 专用 Key（不占 5 把上限）。
- 客户端携带 `sk-acw-` 作为 Bearer Token 请求 Worker，Worker 不保存、不打印，直接透传给 `https://api.aicodewith.ai`，计费由网关负责。
- 网关按路径放行，「连上了 MCP」不等于所有社媒工具路径都已放行。

## 3. 错误处理

- **不要只看 HTTP 状态码**：失败请求也可能返回 HTTP 200 并携带 `{error}` 字段；只有 HTTP 2xx 且信封 `code` 为 200 才算成功并计入计费。
- **空结果不等于失败**：付费路由只要信封 `code` 为 200，即使 `data` 为空也已计费，不要因为结果为空就自动重试；遇到 `{error}` 按失败处理，超时也不要自动重试。

## 4. 排障与发版

- 排查顺序：先确认域名，再确认请求路径，最后检查 `{error}`；不要去翻生图 MCP 的日志。
- 合入 `main` 分支不等于 Worker 已发版（无 cibot 自动推），发版需单独确认本 Worker。
