人看见的是落地页、密钥、Studio、Agent。看不见的那一层决定了第一次 API 能不能打通、图会不会卡在控制台、客服能不能在三分钟里找到那一枪。

这一年基础设施不是为了「上云」改的。每次换地方，都是产品已经撞墙。后面几页按这条线写：为什么改、人少等了什么、账本少错了什么。不写钥匙和内网地址。

控制台曾经在 Vercel。预览链接看起来像现网，钱却不在那。

人合完 main 以为上了，客服按 Runtime Logs 查，查到的是旧站。

第一次 API 成功了，页面却还是 Hobby 那份。所以现网和 PR 预览都迁到洛杉矶 Dokploy。

合 main 仍不等于现网已发，但至少「去哪等绿灯」不再有两套答案。人少等的是那句「上了没」的第二次解释。

请求曾经只走控制台进程。人要在网页里跑 Agent、装 skill、生图、接设备，控制台扛不住会话和文件系统。

手改放到 Cloudflare Worker，Durable Object 记住一场对话。账本仍在网关。Worker 不过钱。

人以为扣了多少，仍然以 Postgres `claude_code` 为准。控制台从此只签发短票、画页面，不再当运行时。

文件曾经过 dashboard。参考图一多，控制台和网关都被字节拖死。

人等的不是模型，是上传。公开域改成 `assets.aicodewith.ai`，同一只桶按谁上传拆开：网站登录走 `user_upload/`，MCP 走 `mcp_upload/`，第三方预签名走 `api_upload/`。

Studio 不再跟上传抢同一条热路径。人少等的是第一张参考图。

排障曾经一张嘴问三份日志。Agent 会话、网关 `req_`、dashboard 页面报错混在一起，客服会拿错口。

美西 SLS 拆成 `aicodewith_agent`、`proxy_project`、`aicodewith_web`。

人丢 request id，先点查网关那份；页面挂了，才看容器 stdout。人少等的是十分钟查错地方。

库曾经被当成一台。对话在 `zeus_sessions`，账本在 `claude_code`，文档在 `payload_cms`，管家记忆在 D1 `zeus_memory`。

把对话库当账本，会去锁一张没有余额的表。把测库 `test_claude_code` 当生产，发票会开给假人。

拆开之后，人问余额先打开账本，人问「刚才那句」才打开对话。账本少错的是那次把聊天当流水。

个人管家和产品 Worker 曾经差点共用一把 Cloudflare token。

产品账号 `tiny-meadow` 管 Agent 和 R2。`tbug.cc` 是另一套：D1、运营点查、Harness、企微、Mac SSH。

混用会把记忆脚本拒掉，也会把私人入口写进产品 zone。两套拆开之后，发 Worker 不再碰管家，管家发版也不再碰用户文件。

机器通了先看主机名。生产 Swarm 在洛杉矶。

staging 在 `dokploy.mergio.dev`。阿姆斯特丹那台 BandwagonHost 只扛 `api.tbug.cc`。

Mac 是隧道源站，不是又一台 VPS。把它们当成一台，就会在测库上改生产，或者拿个人 VPS 当账本。

人少等了第一次出图、第一次查错、第一次确认「上了没」。账本少把预览当现网、少把 Worker 当扣费、少把几份库当成一台。
