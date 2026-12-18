社媒数据要进 Agent，但不能和出图共用一只手。

人说「帮我看这条帖」，走的是另一份 MCP。接反了，社媒会去出图，出图会去发帖。

工具名单看起来还在。干的事已经换了。

仓：`aicodewith-team/aicodewith-social-mcp`（私有）。Cloudflare Worker，无状态。对外 origin `https://social-mcp.aicodewith.ai/mcp`。

这一年 7 次 commit、6 个 PR。提交少，是因为这份活是「另一只手、另一份域」，不是把生图协议再抄一遍。

它干什么。把社交数据工具挂到 Agent 上。用户的 `sk-acw-` bearer 只转给 `https://api.aicodewith.ai`。

Worker 不存 Key，不打印 Key，不过钱。OAuth 仍在网站完成，和生图共用 `source=mcp` 的 Key，不占五把上限。

网关按路径放行，不按「这把 Key 叫 MCP」一刀切。Key 能打 MCP，不等于能打每一条 MCP 路径。

为什么不接到生图那个 Worker。两份协议、两份上游、两份失败形态。绑在同一只 Worker 上，发版会互相拖，查错也会拿错口。

自定义域分开，就是让人看 URL 就知道这只手干什么。生图打 `mcp.aicodewith.ai`。社媒打这个域。不要接到 image worker。

失败可以 HTTP 200 带 `{error}`。不要把 error 字段当成功。客户端只看状态码会把失败当成一次「连上了」。

人看见的是空结果。账本可能已经走了一枪，也可能根本没进网关。页面绿了、工具红了，优先看这一条。先读 error，再决定要不要重试。

感性逻辑很硬。Agent 要有手，手不能只有一只。出图是 BeatAPI，帖子是另一套上游。共用一只 Worker，人会以为「MCP 都能干」。实际上协议已经分家。

分仓、分域、分发版，是为了让下一次接错立刻看见，而不是等用户说「怎么发到图上去了」。

合 main 不等于 Worker 已发。没有 cibot 自动推。查错先认域，再认路径，再读 `{error}`。
