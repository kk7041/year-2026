栈的选择就是过钱的选择。热路径用 Rust，是因为每一毫秒都在记账。Redis 必须和账本同机，是因为限流假活比限流失败更危险。

| | |
| --- | --- |
| 仓 | `aicodewith-team/proxy_project_rust` |
| 前身 | Node 中转仍叫 `proxy_project`。现网热路径是这份 Rust |
| 语言 | Rust + axum |
| 账本 | 生产 PG `claude_code` |
| 限流 / 鉴权缓存 | 同机 TCP Redis。`apk:{key_hash}`。不要 Upstash |
| 测库 | `test_claude_code` |
| 日志 | SLS `proxy_project` |
| 协议 | Claude Messages，GPT Responses，Gemini 原生 |
| 2026 commit | 131 |
| 2026 PR | 71 |

为什么这些行要在。账本和限流拆开，是因为并发 429 发生在进渠道之前，CRL 本来就不会有那一行。测库单独写，是因为测上游不该动生产余额。日志单独进 `proxy_project`，是因为人丢 `req_` 不该去翻页面 SLS。

Agent 适配这些口，网关不为 Agent 改 4xx。永远都是 agent 去向上兼容网关层。
