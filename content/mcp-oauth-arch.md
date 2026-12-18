它不是登录服务，不是 token 仓库，不是 MCP Worker。把登记写进 Worker，发版会把发现文档和出图协议捆死。静态 JSON 单独放，改登记不必发 Worker。

## 它不是什么

不是登录服务，不是 token 仓库，不是 MCP Worker。

人要连 MCP，先发现资源，再去网站授权，再拿一把 `source=mcp` 的 Key 打网关。这三步里，本仓只做第一步的客户端侧：我是谁、我回调去哪。

生图 MCP 的 Worker 只发 Protected Resource Metadata，不保存 token。授权在 aicodewith 网站完成。把登记写进 Worker，发版会把发现文档和出图协议捆死。Worker 无状态，不能当发现文档的真源。网站授权流已经够重，不要再塞一份客户端登记。

根目录一份 `binance-mcp-client.json`。没有构建、没有运行时、没有密钥。改这份文件就是发版。改名字、改 redirect，改这一份。

## 为什么发现文档要离开 Worker

Worker 发版会把出图协议一起推。登记改一次 redirect，不该逼生图协议一起上。网站授权流已经管登录、发 Key、`source=mcp`。再塞一份客户端登记，登录态和静态元数据会焊死。焊死之后，改名字就要发 Worker，人会以为出图坏了。

人以为这个仓会发 token。它不发。人以为生图 MCP 的 Worker 就是注册表。Worker 只声明资源。客户端是谁，以这份 JSON 为准。人以为没有 README 就是半成品。根上就是那份文件，说明书会让人以为这里还有运行时。
