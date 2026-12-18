角色参考图走 `reference_images`，不要塞进首尾帧 `images`。两者同发 MCP 直接报错。

本地参考图复用 dashboard 生产 R2，前缀 `mcp_upload/`，和网站 `user_upload/`、第三方 `api_upload/` 分开。Worker 无状态，key 原样转给网关。日志跟 Agent Chat 共用 SLS `aicodewith_agent`，过滤 `agent_kind: mcp`。

学到的：上限按模型，不要一律 1–30。seedance-2.5 是 30，happywan 是 50。
