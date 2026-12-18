社媒数据要进 Agent，但不能和出图共用一只手。人说「帮我看这条帖」，走的是另一份 MCP。接反了，社媒会去出图，出图会去发帖。

仓：`aicodewith-team/aicodewith-social-mcp`（私有）。Cloudflare Worker，无状态。对外 origin `https://social-mcp.aicodewith.ai/mcp`。这一年 7 次 commit、6 个 PR。

它干什么。把社交数据工具挂到 Agent 上。用户的 `sk-acw-` bearer 只转给 `https://api.aicodewith.ai`。Worker 不存 Key，不过钱。OAuth 仍在网站完成，和生图共用 `source=mcp` 的 Key。网关按路径放行，不按「这把 Key 叫 MCP」一刀切。

为什么不接到生图那个 Worker。两份协议、两份上游、两份失败形态。绑在同一只 Worker 上，发版会互相拖，查错也会拿错口。自定义域分开，就是让人看 URL 就知道这只手干什么。

失败可以 HTTP 200 带 `{error}`。不要把 error 字段当成功。页面绿了、工具红了，优先看这一条。
