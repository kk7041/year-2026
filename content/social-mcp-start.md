用户的 `sk-acw-` bearer 只转给 `https://api.aicodewith.ai`。对外 origin 是 `social-mcp.aicodewith.ai`，不要接到生图 MCP。

OAuth 授权在网站完成，和生图共用 `source=mcp` 的 Key，网关按路径放行。MCP 和 OAuth 失败也会 HTTP 200 带 `{error}`，不要把 error 字段当成功。
