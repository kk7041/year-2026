Studio 要能生图，但不能让浏览器直连 MCP。这个仓把 BeatAPI 参数按目录暴露。目录没有的参数直接拒绝，并带回人能看懂的话术。

仓：`aicodewith-team/aicodewith-image-mcp`（私有）

Cloudflare Worker，完全无状态。地址 `https://mcp.aicodewith.ai/mcp`。用户的 Key 当 Bearer，原样转给网关。
