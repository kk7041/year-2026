最密的一个月。766 次贡献。题换成「人在网页里跑 Agent」。

十月把入口立住。十一月才让手真正长出来。人以为在聊天，其实要改文件、生图、接电脑。没有手的 Agent 只是对话框。控制台扛不住会话和文件系统，也不该把钱放到 Worker 上。

`aicodewith-agent` 10 月 17 日建仓，十一月才开始密。Worker 当会话网关，Durable Object 记一场对话。要能装 skill / MCP / subagent。Pi 运行时进 Cloudflare Container，不要只换 `streamText`，也不要上 VPS。换模型接口不是换手。上 VPS 是把整台机器交给浏览器。容器按会话切开，才能改文件，又不必把整台机器交出去。

协议按模型分：Claude Messages、GPT Responses、Gemini 原生。范永鑫原话「永远都是 agent 去向上兼容网关层」。OpenAI 口打 Claude 要剥 Chat Completions 专有字段，不要让网关为 Agent 改 4xx。网关改了 4xx，所有客户端一起变钝。Agent 自己包一层，只有网页聊天变钝。账本仍在网关。Worker 不过钱。人以为扣了多少，以账本为准。

Studio 接到生图生视频。`aicodewith-image-mcp` 把 BeatAPI 参数按目录暴露。目录没有的参数直接拒绝并带回话术。人调一个库里没有的尺寸，不该静默被改成默认值。静默改会让人以为模型瞎了。社媒 MCP 另走。设备连接器公网只留兑换和 WebSocket。人说「帮我改电脑上的文件」，必须先在网页点批准。

dashboard：侧栏把头像菜单挪下来。Studio / 生视频 tab。落地页适配 1440。报错中文映射。联系二维码读运营配置。人盯着失败的那几秒，要的是中文原因和下一步，不是上游英文和 Request id。

zeus：对话和记忆拆开。11 月 9 日 v18 发版用空模板盖掉记忆，entrypoint 从此跳过 `memory/`。11 月 26 日浏览器工作台上线。真源后来改 D1 + `zeus_sessions`。发版擦掉教训，是因为真源还在 git 里。迁走之后，发版不再擦。

客服后台补错误映射新增口。SLS 开始收上游原始 error body。人丢 request id，先点查网关那份。页面挂了，才看容器。十一月把「网页里的手」和「查得出那一枪」做成同一件事。
