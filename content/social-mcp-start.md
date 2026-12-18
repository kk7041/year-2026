用户的 `sk-acw-` bearer 只转给 `https://api.aicodewith.ai`。

MCP 和 OAuth 失败也会 HTTP 200 带 `{error}`，不要把 error 字段当成功。
