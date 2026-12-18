栈的选择就是过钱的选择。

| | |
| --- | --- |
| 仓 | `aicodewith-team/proxy_project_rust` |
| 语言 | Rust + axum |
| 账本 | 生产 PG `claude_code` |
| 限流 / 鉴权缓存 | 同机 TCP Redis。不要 Upstash |
| 测库 | `test_claude_code` |
| 日志 | SLS `proxy_project` |
| 2026 commit | 131 |
| 2026 PR | 71 |

协议按模型分：Claude Messages，GPT Responses，Gemini 原生。Agent 适配这些口，网关不为 Agent 改 4xx。
