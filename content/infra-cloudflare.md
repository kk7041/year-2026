Cloudflare 在这一年变成产品的手，不是 CDN 备注。

人要在网页里跑 Agent 的时候，控制台进程不够用。会话要挂着、容器要有文件系统、MCP 要出网。这些放到 Worker 上，边缘离用户近，休眠也便宜。自定义域是 `agent.aicodewith.ai`、`mcp.aicodewith.ai`、`social-mcp.aicodewith.ai`、`assets.aicodewith.ai`。打这些域要带浏览器 UA。裸脚本会被 1010 拦——这不是故障，是把扫描挡在产品面外面。

发版也为此改过。本机 `wrangler deploy` 会剥掉 container 块，还会把没准备好的 Durable Object migration 一并带上。现网于是改走 `scripts/deploy-api.sh` 直传 Cloudflare API。默认不带 migration。要上新 DO 才显式开。收益是一次发版不会把所有人的会话 schema 推到半空。

另一套账号是 `tbug.cc`。产品 `CLOUDFLARE_*` 管不了它。这里放 D1 `zeus_memory`、运营 MCP、`harness.tbug.cc`、企微隧道、Mac SSH。记忆脚本认 `TBUG_CLOUDFLARE_*`，两套 token 撞了会拒。这是故意的。有一次差点用产品钥匙改私人 zone，拒掉比事后擦 DNS 便宜。

dashboard 不在 Cloudflare 上。现网和预览都在 Dokploy。Vercel 团队 `exit-sea` 只留旧项目，查 Runtime Logs 不当现网。人问「上了没」，先问是页面、cron，还是 Worker。
