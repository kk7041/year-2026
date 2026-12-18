对外 origin 是 `https://social-mcp.aicodewith.ai/mcp`。不要接到生图 MCP 那个 Worker。Agent 里生图打 `mcp.aicodewith.ai`，社媒打这个域。接反一次，工具名单还在，干的事已经换了。

用户的 `sk-acw-` bearer 只转给 `https://api.aicodewith.ai`。不存、不打印。OAuth 授权在网站完成，和生图共用 `source=mcp` 的 Key，不占五把上限。网关按路径放行。Key 能打 MCP，不等于能打每一条 MCP 路径。

失败也会 HTTP 200 带 `{error}`。不要把 error 字段当成功。客户端只看状态码会把失败当成一次「连上了」。人看见的是空结果，账本可能已经走了一枪，也可能根本没进网关。先读 error，再决定要不要重试。
