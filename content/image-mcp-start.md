# 快速上手与使用规范

使用 `aicodewith-team/aicodewith-image-mcp` 时，请按以下规范接入与排查：

## 1. 确认接入域名

- 生图 MCP 现网地址为 `https://mcp.aicodewith.ai/mcp`。
- 不要与社媒 MCP（`https://social-mcp.aicodewith.ai/mcp`）混用域名，接反会导致工具调用错位。

## 2. 鉴权与密钥流向

- OAuth 授权在产品网站完成，系统会签发一把 `source=mcp` 的专用 Key，不占用用户的 5 把 API Key 上限。
- Agent 与 CLI 携带用户的 `sk-acw-` 作为 Bearer Token 请求 Worker，Worker 不落盘、不打印，直接原样透传给 `https://api.aicodewith.ai`，计费与账本仍由网关处理。

## 3. 参数与参考图校验

- **参数真源**：所有 BeatAPI 参数均从 `ai_models` 目录读取，目录中未定义的键会直接报错拒绝并给出可读提示。调整模型卡片后，记得同步核对 `list_models`。
- **参考图字段**：角色参考图传 `reference_images`，首尾帧传 `images`。两者互斥，同时传入会触发报错。
- **参考图与片长上限**：参考图张数按模型配置（如 `seedance-2.5` 为 30，`happywan` 为 50）；片长范围读模型目录 `video_studio.n`，不要在客户端按固定 1–30 截断。

## 4. 本地文件上传

- 本地参考图上传复用生产 R2，统一走 `mcp_upload/` 前缀，与网站的 `user_upload/`、第三方的 `api_upload/` 保持隔离。
- CLI 不要绕行 dashboard 上传口，网站也不要误打网关文件口。

## 5. 日志与发布

- 日志统一写入 SLS `aicodewith_agent`，排查时请先过滤 `agent_kind: mcp`。
- 代码合入 `main` 不等于 Worker 已上线（无 cibot 自动推），发布需单独确认。
