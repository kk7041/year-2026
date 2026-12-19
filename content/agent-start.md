这一页写给接手 `aicodewith-team/aicodewith-agent`（`agent.aicodewith.ai`）的人：一条对话请求怎么从浏览器走到 Worker、接上工具和设备，以及出问题时先查哪里。

### 1. 登录与 WebSocket 连接

用户从 `dashboard` 登录后进入 Agent Chat。账户充值、开票、返现等控制台弹窗依然走 `DialogShell`，Worker 不过钱。浏览器直连 Worker 的会话 WebSocket，鉴权 token 放在 subprotocol 里，不进 URL——这样用户把分享链接发到群里时，链接里不会带上 Key。管理接口只要带 `Origin` 请求头就会直接返回 403。

### 2. 会话存储与分享投影

对话历史不写网站 Postgres，而是存在 Durable Object 自己的 SQLite 里。分享链接只保存索引，正文在访问时现场投影，因此控制台的分享写口不要再往 Postgres 写快照；别人打开分享页看到的，就是这一刻的实时对话。

### 3. Studio 参考图与 MCP 路由

- **参考图强制注入**：`dashboard` 把参考图 URL 塞进 `<<studio_refs>>`，Worker 剥块后强制写入工具参数（只写在用户文本里，模型会假装没看见）。首尾帧走 `images`，角色参考走 `reference_images`，两边同时传会直接报错，不静默丢图。
- **MCP 地址别接反**：GitHub 插件走官方远程 MCP，登录 OAuth 和插件 OAuth 是两套独立的 client；社媒走 `social-mcp.aicodewith.ai`，生图走 `mcp.aicodewith.ai`。接反了，社媒会去出图，出图会去发帖。

### 4. 本机设备连接器

设备连接器在公网上只保留兑换与 WebSocket 入口，带 `Origin` 或带 query 的请求一律拒绝。写文件、跑命令、浏览器动作必须先弹出网页批准卡，用户确认后才执行；Explore / Studio 场景不挂载本机设备。

### 5. 排障与发版经验

- **「为什么说到一半停了」**：如果气泡里已经调了工具却中途停住，先去 SLS 项目 `aicodewith_agent`（注意是带下划线的日志项目名，仓库名是 `aicodewith-agent`）看这一步是不是打满了 4096 token，通常不是 12 步硬停，也不是 400。
- **确认卡必须带 prompt**：没有 prompt 的确认卡会直接空跑。
- **发版纪律**：合 `main` 不等于 Worker 已发。使用产品 Cloudflare 账号 `tiny-meadow` 走 `scripts/deploy-api.sh` 发布，不要直接跑 `wrangler` 以免默默带出 Durable Object migration，也不要用个人 token 发这个 Worker。
- **向上兼容网关**：协议变更时永远由 Agent 适配网关，不让网关为 Agent 改 4xx 行为。