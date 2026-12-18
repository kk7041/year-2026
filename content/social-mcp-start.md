对外 origin 是 `https://social-mcp.aicodewith.ai/mcp`。不要接到生图 MCP 那个 Worker。

Agent 里生图打 `mcp.aicodewith.ai`，社媒打这个域。接反一次，工具名单还在，干的事已经换了。出图会去发帖。发帖会去出图。

用户的 `sk-acw-` bearer 只转给 `https://api.aicodewith.ai`。不存、不打印。Worker 无状态，不过钱。人问「扣了多少」，仍去网关。这只手只转协议。

OAuth 授权在网站完成，和生图共用 `source=mcp` 的 Key，不占五把上限。网关按路径放行。

Key 能打 MCP，不等于能打每一条 MCP 路径。一把 Key 过了鉴权，仍可能在社媒这条路上被拒。不要把「连上了」当成「这条工具能跑」。

失败也会 HTTP 200 带 `{error}`。不要把 error 字段当成功。客户端只看状态码会把失败当成一次「连上了」。

人看见的是空结果，账本可能已经走了一枪，也可能根本没进网关。先读 error，再决定要不要重试。

查错先认域。URL 对了，再看路径。路径对了，再看 `{error}`。不要先去翻生图那份日志。两只手的失败长得不像。

合 main 不等于 Worker 已发。没有 cibot 自动推。发版看这只 Worker，不要跟着生图一起推。
