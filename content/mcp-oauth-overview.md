MCP 服务器的公开 OAuth 客户端元数据仓库。它只是一份静态 JSON，不是授权服务器。

客户端想要声明“我是谁、回调去哪”，读这里；人要登录、发 Key，依然去产品网站。在完整的三步链路里，这个仓库只负责第一步的客户端侧。

仓库信息：[`kk7041/mcp-oauth`](https://github.com/kk7041/mcp-oauth)（公开），建仓于 2026-08-24。仓库里故意不放 README，根目录直接就是 `binance-mcp-client.json`。2026 年共 1 次 commit、0 个 PR。

## 它干什么

它为 MCP 客户端的发现与注册提供 CIMD（Client ID Metadata Document）。

整个分工非常干净：生图 MCP 的 Worker 只负责返回 Protected Resource Metadata，不保存 token；真正的 OAuth 授权在 aicodewith 产品网站完成，并签发一把 `source=mcp` 的 Key；而本仓既不是登录服务，也不是 token 仓库，更不是 MCP Worker，只存那一份静态客户端元数据。

## 为什么单独放一个仓

八月起 MCP 开始需要被客户端自动发现。Worker 本身无状态，不适合当发现文档的真源；而产品网站的授权流已经足够重，不该再往里塞一份客户端登记。如果把发现文档和授权服务混在一起，每次发版都会把登录态和静态元数据捆着一起推。

拆出来以后，根目录就这一份 `binance-mcp-client.json`——没有构建步骤、没有运行时、没有密钥。以后改客户端名字或 redirect 地址，改这一份文件就是发版，完全不必动 Worker。

## 常见误区

- **以为这个仓会发 token**：它完全不发 token，授权和发 Key 都在产品网站完成。
- **以为生图 MCP 的 Worker 就是注册表**：Worker 只声明资源本身；客户端是谁，以这份 JSON 为准。
- **以为改客户端名字要重新发 Worker**：改这份静态 JSON 就够了。
- **以为没有 README 就是半成品**：根目录就这一份文件，反而不需要多写一份说明书让人误以为这里还有运行时。

发现文档和授权服务不要捆死。静态文件单独放，改登记不必发 Worker，人要登录依然去产品网站。
