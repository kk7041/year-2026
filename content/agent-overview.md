Agent 要有手，不能只聊天。这个仓没有前端。UI 在 dashboard，手在 Cloudflare Worker。Durable Object 记住一场对话，再接到 MCP、文件系统、本机设备。

仓：`aicodewith-team/aicodewith-agent`（私有）。2026-10-17 建仓。线上 `agent.aicodewith.ai`。这一年 92 次 commit、54 个 PR。

为什么不放进 dashboard 进程。人要在网页里装 skill、改文件、生图、接电脑。控制台扛不住会话和文件系统，也不该把钱放到 Worker 上。账本仍在网关。Worker 只拿用户的 Agent Key 去打。人以为扣了多少，以 Postgres 为准。

五类 Durable Object 是五只手。`ChatAgent` 记住这一场。`SessionIndex` 给人自己的列表。`AgentSandbox` 每用户一个容器，目录按会话切开——这才能改文件，又不必把整台 VPS 交给浏览器。`DeviceAccount` 管 Windows / Mac 连接器。`AdminIndex` 是只读管理镜像。Hibernation 默认开。关掉会把闲置会话的账单从偶发变成常驻。

协议永远向上兼容网关。Claude 走 Messages，GPT 走 Responses，Gemini 走原生。不要让网关为 Agent 改 4xx。GPT 的缓存键按 session 钉，时钟不要写进 `instructions`。同会话工具循环一旦 miss cache，账单会按「每轮都是新对话」往上走。

发版 `scripts/deploy-api.sh`，不要 wrangler。合 main 不等于 Worker 已发。没有 cibot 自动推。日志进 SLS `aicodewith_agent`。
