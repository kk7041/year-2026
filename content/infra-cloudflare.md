两套 Cloudflare，不要混。

## 产品账号

管 Agent Chat、生图 MCP、社媒 MCP、R2 桶、自定义域：

- `agent.aicodewith.ai`
- `mcp.aicodewith.ai`
- `social-mcp.aicodewith.ai`
- `assets.aicodewith.ai`

打这些域要带浏览器 UA。裸 urllib 会被 1010 拦。

发 Agent Worker 走 `scripts/deploy-api.sh` 直传 Cloudflare API。不要 `wrangler deploy`：本机 wrangler 会剥 container 块，还会把未应用的 migration 带上。默认不带 Durable Object migration。要上新 DO 才显式 `--migrate-v5`。

## 个人账号 `tbug.cc`

管：

- D1 `zeus_memory`：zeus 记忆真源，不是对话库
- 运营 MCP Worker（Hyperdrive 连只读库）
- `harness.tbug.cc`、企微隧道、Mac SSH、Try Omarchy noVNC
- Zero Trust：Harness Access、Ops MCP Portal、邮箱 OTP

产品 `CLOUDFLARE_*` 管不了这个 zone。记忆脚本认 `TBUG_CLOUDFLARE_*`，两套 token 撞了会拒。

## 不在 Cloudflare 上的

dashboard 现网和 PR 预览都在 Dokploy。Vercel `exit-sea` 只留旧项目，查 Runtime Logs 不当现网。CMS / 文档站曾在 Vercel，内容源是 Payload。
