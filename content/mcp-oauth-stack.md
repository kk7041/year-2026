静态文件单独放，是为了发现文档和授权服务不要捆死。提交只有一次，是因为这份 JSON 不该每周改。改多了，客户端会发现一份和网站授权对不上的登记。

它不是登录服务，不是 token 仓库，不是 MCP Worker。授权仍在产品网站完成。Worker 只声明资源。客户端是谁，以这份 JSON 为准。

| | |
| --- | --- |
| 仓 | `kk7041/mcp-oauth` |
| 可见 | 公开 |
| 形态 | 静态 CIMD JSON |
| 根文件 | `binance-mcp-client.json` |
| 不是 | 登录服务、token 仓库、MCP Worker |
| 2026 commit | 1 |
| 2026 PR | 0 |

授权仍在产品网站完成。Worker 只声明资源。客户端是谁，以这份 JSON 为准。改这份文件就是发版。不要在这里发 token。
