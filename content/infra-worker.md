产品面上的「有手」都是 Cloudflare Worker，不是 dashboard 进程。改聊天运行时去 `aicodewith-agent`，改页面和签发 token 去 dashboard。

## Agent Chat

自定义域 `agent.aicodewith.ai`。浏览器 WebSocket 走 `/agents/chat-agent/<sessionId>`，token 在 subprotocol，不进 URL。JWE 短 TTL，带 Origin 的管理口直接 403。

Durable Object：

| DO | 作用 |
| --- | --- |
| `ChatAgent` | 每场会话，历史在 DO SQLite |
| `SessionIndex` | 每用户会话列表 |
| `AgentSandbox` | 每用户一个容器，会话目录 `/workspace/s/<sid>`，出网白名单 |
| `AdminIndex` | 全局只读管理镜像 |
| `DeviceAccount` | 每用户设备账本，Windows / Mac 连接器 |

Hibernation 默认开，禁止关掉。发版 `bash scripts/deploy-api.sh`，不要 wrangler，不要默默带 migration。

模型永远适配网关：Claude `/v1/messages`，GPT `/v1/responses`，Gemini generateContent，其余 chat completions。不要让网关为 Agent 改协议。GPT 的 `prompt_cache_key` 按 session 钉，时钟不要写进 `instructions`。

Studio 参考图：dashboard 把 URL 塞进 `<<studio_refs>>`，Worker 剥块后强制注入工具参数。图片仍进 `images` 当首尾帧；MCP 新字段 `reference_images` 是角色参考，两边不要混。

GitHub 插件走官方远程 MCP。登录 OAuth 和插件 OAuth 是两套 client id。社媒插件打 `social-mcp.aicodewith.ai`，生图打 `mcp.aicodewith.ai`，不要接反。

## 生图 / 社媒 MCP

都是无状态 Worker，`createMcpHandler`，Streamable HTTP。用户的 `sk-acw-` 原样转给 `api.aicodewith.ai`，不存、不打印。OAuth 授权在网站完成，Worker 只发 Protected Resource Metadata。

## 运营 MCP

挂在个人账号，不是产品账号。Hyperdrive 连生产只读库。点查用户 / 请求 / 订单 / SLS，禁止全表扫。企微归档不在这个 Worker。

## 日志转发

主 Worker 自己的 Workers Logs 可以关。结构化日志打 `acw_ops_v1`，`tail_consumers` 接到 SLS forwarder，和 Agent Chat 共用 `aicodewith_agent` 这份 LogStore。查 MCP 过滤 `agent_kind: mcp`。
