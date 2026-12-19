Agent Chat 是能真正动手的对话产品，不只是陪聊窗口。

仓 `aicodewith-team/aicodewith-agent`（私有）建于 2026 年 10 月 17 日，线上入口 `agent.aicodewith.ai`。这一年累计 92 次 commit、54 个 PR，部署在产品 Cloudflare 账号 `tiny-meadow` 下——不用个人账号或个人域名发这个 Worker。

### 为什么把「手」放在 Worker，不放进控制台

用户从 `dashboard` 登录后进入 Agent Chat，界面在控制台，真正执行动作的「手」在 Cloudflare Worker。用户在对话里装 skill、改文件、生图、调 MCP、连接本机设备，控制台进程扛不住长会话和容器文件系统，也不该把执行环境混进网页后端。

钱和账本同样不经过 Worker。充值、开票、返现这些资金确认全部留在控制台的 `DialogShell` 里；Worker 只拿用户的 Agent Key 去请求网关，真实扣费与用量一律以网关写入 Postgres 的流水为准。十月刚上线时只能纯聊天、没有手；如果强行把工具执行塞进控制台进程，第一次出图就会卡死在页面请求里。

### 五类 Durable Object 各自管什么

浏览器通过 WebSocket 直连 Worker 会话路径，五类 Durable Object 分工接住整场对话：

- `ChatAgent`：记住当前这一场对话的上下文、工具循环与状态。
- `SessionIndex`：维护用户自己的会话列表。
- `AgentSandbox`：每用户一个 Cloudflare Container 沙箱，目录按会话切开，既能改文件、跑命令，又不必把整台 VPS 暴露给浏览器。
- `DeviceAccount`：管理 Windows / Mac 本机设备连接器，高危动作先出网页批准卡，用户点头才碰本机。
- `AdminIndex`：只读管理镜像，供后台排查使用。

Hibernation 默认开启。关掉它会把闲置会话的资源开销从按需偶发变成常驻计费。

### 永远向上兼容网关

协议上永远都是 agent 去向上兼容网关层：Claude 走 Messages，GPT 走 Responses，Gemini 走原生格式，绝不让网关为了迁就 Agent 而改动 4xx 行为。GPT 的缓存键按 session 钉住，不在 `instructions` 里写入动态时间——多轮工具循环一旦 miss cache，账单就会按「每轮都是新对话」往上涨。

### 常见误区与真实边界

- **以为聊天记录在网站数据库里**：历史其实存在 Durable Object 自己的 SQLite 中；分享链接只存索引，正文在打开时现场投影，看到的是此刻的对话，不是冻在账本里的快照。
- **以为图只要贴进对话模型就能看见**：Studio 参考图由 `dashboard` 塞进 `<<studio_refs>>`，Worker 剥块后强制注入工具参数。首尾帧走 `images`，角色参考走 `reference_images`，两边同发直接报错，绝不静默丢图。
- **以为聊完就算扣过费**：Worker 不过钱，账本只认网关那一枪。
- **以为合了 `main` 就上线了**：没有 cibot 自动推，合入 `main` 不等于 Worker 已发版；必须通过 `scripts/deploy-api.sh` 发布，运行日志统一进入 SLS 项目 `aicodewith_agent`（注意这是日志项目名，仓库叫 `aicodewith-team/aicodewith-agent`）。