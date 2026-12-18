先认域。生图打 `https://mcp.aicodewith.ai/mcp`。社媒打另一只 Worker。

接反一次，工具名单还在，干的事已经换了。出图会去发帖。发帖会去出图。

OAuth 在网站完成。Worker 只声明自己是谁。发一把 `source=mcp` 的 Key，不占五把上限。

Agent 和 CLI 拿用户的 `sk-acw-` 当 Bearer，原样转给 `https://api.aicodewith.ai`。不存、不打印。人问「这把 Key 去哪了」，答案是没去任何地方。账本仍在网关。

角色参考图走 `reference_images`，不要塞进首尾帧 `images`。两者同发 MCP 直接报错。

人以为「同一张图」，协议上不是。静默丢会让人以为模型瞎了。报错是为了让人看见抄错了哪一步。

本地参考图复用 dashboard 生产 R2，前缀 `mcp_upload/`，和网站 `user_upload/`、第三方 `api_upload/` 分开。

CLI 不要绕到 dashboard 上传口。网站不要去打网关文件口。Worker 无状态，文件不落在边缘。

参数从目录读。BeatAPI 能发哪些键，以 `ai_models` 为准。目录没有的参数直接拒绝，并带回人能看懂的话术。不要把未知字段原样塞给上游。改卡片，MCP `list_models` 要一起对。

上限按模型，不要一律 1–30。seedance-2.5 是 30，happywan 是 50。时长写死成一套，长视频会中途被掐。人会以为渠道挂了。

日志跟 Agent Chat 共用 SLS `aicodewith_agent`，过滤 `agent_kind: mcp`。查 MCP 不要把会话翻进来。合 main 不等于 Worker 已发。
