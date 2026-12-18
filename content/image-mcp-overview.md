Studio 要能生图，但不能让浏览器直连 MCP。

人在网页里点「出图」，真正打出去的是目录里那套 BeatAPI 参数。

浏览器看见的是按钮。协议、时长、参考图字段，都在这只 Worker 上。

仓：`aicodewith-team/aicodewith-image-mcp`（私有）。Cloudflare Worker，完全无状态。地址 `https://mcp.aicodewith.ai/mcp`。这一年 23 次 commit、13 个 PR。

它干什么。Agent 和 CLI 拿用户的 `sk-acw-` 当 Bearer，原样转给 `https://api.aicodewith.ai`。

Worker 不存 Key，不打印 Key，不过钱。账本仍在网关。人以为扣了多少，以 Postgres 为准。

为什么单独成仓。控制台扛不住本地文件和长任务。浏览器也不该看见 MCP 协议。

OAuth 在网站完成，发一把 `source=mcp` 的 Key，不占五把上限。Worker 只声明自己是谁。接反社媒那个域，出图会去发帖。

目录是这只手的真源。人看到的模型和参数仍从 `ai_models` 读。BeatAPI 有哪些键能发，以卡片为准。

目录没有的键直接拒绝，并带回人能看懂的话术。不要静默丢掉，也不要把未知字段原样塞给上游。静默丢会让人以为模型瞎了。原样塞会让上游用英文甩回来，客服对不上。

参考图是两套字段，不是一张图的两个别名。角色参考走 `reference_images`。首尾帧走 `images`。

人以为「同一张图」，协议上不是。两者同发，MCP 直接报错。这才让人看见哪一步抄错了，而不是等模型空跑。

本地文件复用 dashboard 生产 R2，前缀 `mcp_upload/`。网站登录走 `user_upload/`。第三方预签名走 `api_upload/`。

三条路若都打控制台，第一次出图会卡在上传，而不是卡在模型。CLI 不要绕到 dashboard 上传口。网站不要去打网关文件口。

时长按模型，不要一律 1–30。seedance-2.5 是 30，happywan 是 50。上限写死成一套，长视频会中途被掐。人会以为渠道挂了，其实是这只手自己先停。

日志跟 Agent Chat 共用 SLS `aicodewith_agent`，过滤 `agent_kind: mcp`。不要把会话和工具混成一锅。人丢一次失败，先看种类，再看网关那一枪。

十一月接到 Studio。改卡片，MCP `list_models` 要一起对。这才是「第一个版本就不能硬编码」。合 main 不等于 Worker 已发。没有 cibot 自动推。
