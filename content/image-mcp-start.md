角色参考图走 `reference_images`，不要塞进首尾帧 `images`。两者同发 MCP 直接报错。人以为「同一张图」，协议上不是。静默丢会让人以为模型瞎了。

本地参考图复用 dashboard 生产 R2，前缀 `mcp_upload/`，和网站 `user_upload/`、第三方 `api_upload/` 分开。CLI 不要绕到 dashboard 上传口。网站不要去打网关文件口。Worker 无状态，key 原样转给网关。日志跟 Agent Chat 共用 SLS `aicodewith_agent`，过滤 `agent_kind: mcp`。

上限按模型，不要一律 1–30。seedance-2.5 是 30，happywan 是 50。目录没有的参数直接拒绝，并带回人能看懂的话术。OAuth 在网站完成，`source=mcp` 的 Key 不占五把上限。
