MCP 是「Agent 要有手」的具体形状。

- `aicodewith-image-mcp`：生图生视频。角色参考图走 `reference_images`，不要塞进首尾帧
- `aicodewith-social-mcp`：社媒数据
- `aicodewith-ops-mcp`：生产库点查 + 美西 SLS，只读
- `wecom-agent-mcp`：企微桌面库
- `mcp-oauth`：公开的 OAuth 客户端元数据

学到的：只读点查禁止全表扫。MCP 和 OAuth 失败也会 HTTP 200 带 `{error}`，不要把 error 字段当成功。
