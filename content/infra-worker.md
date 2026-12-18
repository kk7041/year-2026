Agent 要有手，不能只聊天。手不在 dashboard 进程里。

控制台曾经想自己扛会话。人要装 skill、改文件、接 Windows / Mac，进程立刻不够用。

改聊天运行时去 `aicodewith-agent`。改页面、签发短 token 去控制台。

浏览器连 `agent.aicodewith.ai`，WebSocket 走会话路径，token 放在 subprotocol，不进 URL。

人把分享链接丢到群里，链接里不会出现 Key。管理口带 Origin 直接 403，避免网页误打运维接口。

人少等的是把 Key 从聊天记录里抠出来再重发。

每场对话是一个 Durable Object。`ChatAgent` 记住这一场，历史在 DO 自己的 SQLite，不写网站 Postgres。

`SessionIndex` 给人自己的会话列表。`AgentSandbox` 每用户一个容器，目录按会话切开，出网有白名单——这才能装 skill、改文件，又不必把整台 VPS 交给浏览器。

`DeviceAccount` 管 Windows / Mac 连接器。Hibernation 默认开。

关掉会把闲置会话的账单从「偶发」变成「常驻」。账本少错的是把睡觉的对话按醒着计。

发版 `bash scripts/deploy-api.sh`。不要 wrangler，不要默默带 migration。

合 main 不等于 Worker 已发。人说合并发版才发。没有 cibot 自动推。页面上了、cron 没跑、Worker 没发，对人是三种「没上」。

模型永远适配网关。Claude 走 Messages，GPT 走 Responses，Gemini 走原生。

不要让网关为 Agent 改 4xx。GPT 的缓存键按 session 钉，时钟不要写进 `instructions`。

这一条省的是钱：同会话工具循环一旦 miss cache，账单会按「每轮都是新对话」往上走。

人问「Agent 是不是多扣了」，先看网关流水，再看缓存键。

Studio 参考图也经过这里。dashboard 把 URL 塞进 `<<studio_refs>>`，Worker 剥块后强制注入。

首尾帧和角色参考分字段，混了 MCP 直接报错。人以为「同一张图」，协议上不是。静默丢会让人以为模型瞎了，账本却已经按发出去的那张计。

生图 MCP、社媒 MCP 都是无状态 Worker。用户的 Key 原样转给网关，不存、不打印。

OAuth 在网站完成，Worker 只声明自己是谁。接反两个域，社媒会去出图，出图会去发帖。

人少等的是「工具在，就是打错地方」那一轮。

运营 MCP 挂在个人账号。Hyperdrive 连只读库。

点查用户、请求、订单、SLS，禁止全表扫。这才让「运营要能被 Agent 点查」成立，又不会把生产表扫穿。

主 Worker 自己的 Workers Logs 可以关。结构化日志打到转发器，和 Agent Chat 共用 `aicodewith_agent`。

查 MCP 过滤种类，不要把会话和工具混成一锅。人少等的是在会话日志里翻工具失败。
