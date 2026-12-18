Agent 要有手，不能只聊天。

这个仓没有前端。UI 在 dashboard，手在 Cloudflare Worker。Durable Object 记住一场对话，再接到 MCP、文件系统、本机设备。

仓：`aicodewith-team/aicodewith-agent`（私有）。2026-10-17 建仓。线上 `agent.aicodewith.ai`。这一年 92 次 commit、54 个 PR。产品 Cloudflare 账号 `tiny-meadow`。不要用个人域名发这个 Worker。

为什么不放进 dashboard 进程。人要在网页里装 skill、改文件、生图、接电脑。控制台扛不住会话和文件系统，也不该把钱放到 Worker 上。

账本仍在网关。Worker 只拿用户的 Agent Key 去打。人以为扣了多少，以 Postgres 为准。十月能聊天、没有手。把手放进 dashboard 进程，第一次出图会卡在控制台。

浏览器连 Worker，不是控制台。WebSocket 走会话路径。会话自己记住。沙箱里改文件。设备连接器经批准后碰本机。Studio 参考图也经过这里：dashboard 把 URL 塞进协议，Worker 剥块后强制注入。

五类 Durable Object 是五只手。`ChatAgent` 记住这一场。`SessionIndex` 给人自己的列表。`AgentSandbox` 每用户一个容器，目录按会话切开——这才能改文件，又不必把整台 VPS 交给浏览器。`DeviceAccount` 管 Windows / Mac 连接器。`AdminIndex` 是只读管理镜像。

Hibernation 默认开。关掉会把闲置会话的账单从偶发变成常驻。

协议永远向上兼容网关。Claude 走 Messages，GPT 走 Responses，Gemini 走原生。不要让网关为 Agent 改 4xx。GPT 的缓存键按 session 钉，时钟不要写进 `instructions`。同会话工具循环一旦 miss cache，账单会按「每轮都是新对话」往上走。

人以为聊天记录在网站库里。历史在 Durable Object 自己的 SQLite。分享链接只有索引，正文现场投影。人打开分享页看到的是此刻的对话，不是冻在账本里的快照。

人以为「同一张图」。dashboard 把 URL 塞进 `<<studio_refs>>`，Worker 剥块后注入。首尾帧走 `images`，角色参考走 `reference_images`。两边同发直接报错，不静默丢。静默丢会让人以为模型瞎了。

人以为聊完就扣过了。Worker 不过钱。账本认的是网关那一枪。

人以为合了 main，Agent 就上了。发版 `scripts/deploy-api.sh`，不要 wrangler。合 main 不等于 Worker 已发。没有 cibot 自动推。日志进 SLS `aicodewith_agent`。

范永鑫：「永远都是 agent 去向上兼容网关层。」
