Agent 要有手，不能只聊天。这个仓没有前端。UI 在 dashboard，手在 Cloudflare Worker。Durable Object 记住一场对话，再接到 MCP 和文件系统。

仓：`aicodewith-team/aicodewith-agent`（私有）

2026-10-17 建仓。线上 `agent.aicodewith.ai`。协议按模型分，永远向上兼容网关，不让网关为 Agent 改 4xx。
