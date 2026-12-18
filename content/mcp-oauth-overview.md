MCP 服务器的公开 OAuth 客户端元数据。静态 JSON，不是授权服务器。

人要让客户端发现「这个客户端是谁」，读这里。人要登录、发 Key，仍去产品网站。三步里，本仓只做第一步的客户端侧。

仓：[`kk7041/mcp-oauth`](https://github.com/kk7041/mcp-oauth)（公开）。2026-08-24 建仓。没有 README，根上就是 `binance-mcp-client.json`。这一年 1 次 commit、0 个 PR。

它干什么。

给 MCP 客户端发现和注册用的 CIMD。生图 MCP 的 Worker 只发 Protected Resource Metadata，不保存 token。授权在 aicodewith 网站完成。这个仓不是登录服务，不是 token 仓库，不是 MCP Worker。

为什么单独放。

Worker 无状态，不能当发现文档的真源。网站授权流已经够重，不要再塞一份客户端登记。根目录一份 JSON，没有构建、没有运行时、没有密钥。改名字、改 redirect，改这一份。

八月 MCP 开始要被客户端发现。发现文档和授权服务混在一起，发版会把登录态和静态元数据一起推。分开之后，改客户端登记不必发 Worker。

模块是什么意思。

根上那份 `binance-mcp-client.json` 就是全部。没有构建、没有运行时、没有密钥。改这份文件就是发版。Worker 只声明自己是谁。客户端是谁，以这份 JSON 为准。授权仍在产品网站完成，发一把 `source=mcp` 的 Key。

人以为发生了什么。

人以为这个仓会发 token。它不发。人以为生图 MCP 的 Worker 就是注册表。Worker 只声明资源。人以为改客户端名字要发 Worker。改这一份 JSON 就够了。人以为没有 README 就是半成品。根上就是那份文件，说明书会让人以为这里还有运行时。

感性逻辑。发现文档和授权服务不要捆死。静态文件单独放，改登记不必发 Worker。人要登录，仍去产品网站。
