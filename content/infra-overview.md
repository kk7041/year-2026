人看见的是落地页、密钥、Studio、Agent。看不见的那一层决定了第一次 API 能不能打通、图会不会卡在控制台、客服能不能在三分钟里找到那一枪。

这一年基础设施不是为了「上云」改的。每次换地方，都是产品已经撞墙。

控制台曾经在 Vercel。预览链接看起来像现网，钱却不在那。人合完 main 以为上了，客服按 Runtime Logs 查，查到的是旧站。所以现网和 PR 预览都迁到洛杉矶 Dokploy。合 main 仍不等于现网已发，但至少「去哪等绿灯」不再有两套答案。

请求曾经只走控制台进程。人要在网页里跑 Agent、装 skill、生图、接设备，控制台扛不住会话和文件系统。手改放到 Cloudflare Worker，Durable Object 记住一场对话。账本仍在网关。Worker 不过钱。人以为扣了多少，仍然以 Postgres `claude_code` 为准。

文件曾经过 dashboard。参考图一多，控制台和网关都被字节拖死。公开域改成 `assets.aicodewith.ai`，同一只桶按谁上传拆开：网站登录走 `user_upload/`，MCP 走 `mcp_upload/`，第三方预签名走 `api_upload/`。收益是 Studio 不再跟上传抢同一条热路径。

排障曾经一张嘴问三份日志。Agent 会话、网关 `req_`、dashboard 页面报错混在一起，客服会拿错口。美西 SLS 拆成 `aicodewith_agent`、`proxy_project`、`aicodewith_web`。人丢 request id，先点查网关那份；页面挂了，才看容器 stdout。

个人管家和产品 Worker 曾经差点共用一把 Cloudflare token。产品账号 `tiny-meadow` 管 Agent 和 R2。`tbug.cc` 是另一套：D1 `zeus_memory`、运营点查、Harness、企微、Mac SSH。混用会把记忆脚本拒掉，也会把私人入口写进产品 zone。两套拆开之后，发 Worker 不再碰管家，管家发版也不再碰用户文件。

机器通了先看主机名。生产 Swarm 在洛杉矶。staging 在 `dokploy.mergio.dev`。阿姆斯特丹那台 BandwagonHost 只扛 `api.tbug.cc`。Mac 是隧道源站，不是又一台 VPS。把它们当成一台，就会在测库上改生产，或者拿个人 VPS 当账本。

后面几页按这条线写：为什么改、人少等了什么、账本少错了什么。不写钥匙和内网地址。
