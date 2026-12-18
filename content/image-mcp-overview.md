Studio 要能生图，但不能让浏览器直连 MCP。人在网页里点「出图」，真正打出去的是目录里那套 BeatAPI 参数。这个仓把参数按 `ai_models` 暴露。目录没有的键直接拒绝，并带回人能看懂的话术。不要静默丢掉，也不要把未知字段原样塞给上游。

仓：`aicodewith-team/aicodewith-image-mcp`（私有）。Cloudflare Worker，完全无状态。地址 `https://mcp.aicodewith.ai/mcp`。这一年 23 次 commit、13 个 PR。

它干什么。Agent 和 CLI 拿用户的 `sk-acw-` 当 Bearer，原样转给 `https://api.aicodewith.ai`。Worker 不存 Key，不打印 Key，不过钱。账本仍在网关。人以为扣了多少，以 Postgres 为准。

为什么单独成仓。控制台扛不住本地文件和长任务。浏览器也不该看见 MCP 协议。OAuth 在网站完成，发一把 `source=mcp` 的 Key，不占五把上限。Worker 只声明自己是谁。接反社媒那个域，出图会去发帖。

十一月接到 Studio。人看到的模型和参数仍从目录读。改卡片，MCP `list_models` 要一起对。这才是「第一个版本就不能硬编码」。
