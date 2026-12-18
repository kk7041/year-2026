浏览器连的是 Worker，不是控制台。WebSocket 走会话路径，token 放在 subprotocol，不进 URL。人把分享链接丢到群里，链接里不会出现 Key。管理口带 Origin 直接 403。

登录后从 dashboard 进 Agent Chat。界面在控制台，手在 `agent.aicodewith.ai`。装 skill、改文件、生图、接设备，都从这场对话出去。钱仍打网关。Worker 不过钱。

会话不写网站 Postgres。历史在 Durable Object 自己的 SQLite。分享链接只有索引，正文现场投影。dashboard 分享写口不要再写库。人打开分享页看到的是此刻的对话，不是冻在账本里的快照。

Studio 参考图也经过这里。dashboard 把 URL 塞进 `<<studio_refs>>`，Worker 剥块后强制注入工具参数。只写在用户文本里，模型会假装没看见。首尾帧走 `images`，角色参考走 `reference_images`。两边同发直接报错，不静默丢。

GitHub 插件走官方远程 MCP。登录 OAuth 和插件 OAuth 是两套 client。社媒打 `social-mcp.aicodewith.ai`，生图打 `mcp.aicodewith.ai`，不要接反。接反了，社媒会去出图，出图会去发帖。

设备连接器公网只留兑换和 WebSocket。带 Origin 或带 query 一律拒绝。写文件、跑命令、浏览器动作先出网页批准卡。Explore / Studio 不挂设备。人说「帮我改电脑上的文件」，必须先点头。

人说「为啥停下来了」，先看是不是该步打满 4096。那不是 12 步硬停，也不是 400。气泡里已经调了工具、还停，优先看这一条。

学到的：没有 prompt 的确认卡会空跑。发版不要默默带 Durable Object migration。要上新 DO 才显式开。合 main 不等于 Worker 已发。产品账号 `tiny-meadow`，不要用个人 token 发这个 Worker。永远都是 agent 去向上兼容网关。
