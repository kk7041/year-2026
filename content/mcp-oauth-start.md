## 它做什么、不做什么

`kk7041/mcp-oauth` 只是给 MCP 客户端发现用的静态 JSON，**不是授权服务器**。OAuth 登录、授权和签发 Key 依然在各产品网站完成，不要在这个仓里发 token。

## 目录与维护方式

仓库根目录只有一份 `binance-mcp-client.json`，没有构建脚本、没有运行时、也没有任何密钥。

- **职责边界**：生图 MCP 的 Worker 只声明自己是谁（Protected Resource Metadata），不要把 Worker 当成客户端注册表；客户端的身份与回调信息，统一以这份 JSON 为准。
- **修改即发版**：需要改客户端名称或 redirect 地址时，直接改这份 `binance-mcp-client.json` 即可。把发现文档从授权服务里拆出来，就是为了避免发版时把登录态和静态元数据捆在一起——以后改登记不必再发 Worker。

## 常见误区

没有 README 不是半成品，根目录本身就是全部内容；这个仓不发 token，也不跑服务。发现文档单独放，改登记就不必惊动 Worker。
