MCP 服务器的公开 OAuth 客户端元数据。静态 JSON，不是授权服务器。人要让 Claude Code 发现「这个客户端是谁」，读这里。人要登录、发 Key，仍去产品网站。

仓：[`kk7041/mcp-oauth`](https://github.com/kk7041/mcp-oauth)（公开）。2026-08-24 建仓。没有 README，根上就是 `binance-mcp-client.json`。这一年 1 次 commit、0 个 PR。

它干什么。给 MCP 客户端发现和注册用的 CIMD。生图 MCP 的 Worker 只发 Protected Resource Metadata，不保存 token。授权在 aicodewith 网站完成。这个仓不是登录服务，不是 token 仓库，不是 MCP Worker。

为什么单独放。Worker 无状态，不能当发现文档的真源。网站授权流已经够重，不要再塞一份客户端登记。根目录一份 JSON，没有构建、没有运行时、没有密钥。改名字、改 redirect，改这一份。
