人问余额，不该先打开对话库。这一年最贵的混用，就是把几份 Postgres 当成一台。

Harness 里「你的 PG」是 `zeus_sessions`。飞书、cron、网页、Harness 的对话在那里。它不是生产账本。账本是生产 Swarm 上的 `claude_code`，和 Redis 同机。

用户、Key、余额、订单、渠道、模型卡片都在这份。测库 `test_claude_code` 在 staging 宿主机，和 SSH 不同口，可写，给测网关、测上游。

把测库当生产，发票会开给假人；把对话库当账本，会去锁一张根本没有余额的表。人少等的是「余额在哪」的第二次打开。账本少错的是那次把聊天当流水。

CMS 是同机另一份 `payload_cms`。文档和导航不进账本，账本也不该进文档站。

连接上限八十。文档站预渲染曾经随机 500，原因是 SSG 把连接打满。人等的是一篇指南，后台却在跟预渲染抢连接。限流之后，发文档不再跟 CMS 后台抢。

排障账号 `yongxing` 全库只读。`search_path` 先走 `owner_read`。

用户、Key、流水对 `public` 直接 SELECT 会被拒。视图能看余额和人，看不到明文 Key、密码、渠道钥匙。

这才敢让 Agent 点查。改模型卡片、价格、封号仍走运营后台 JSON。

直接改 PG 绕过确认卡，账本和页面会各说各话。人少等的是给 Agent 再开一把写库钥匙。

两套用户 ID 曾经让用量对不上人。登录 UUID 在 `users.supabase_user_id`。

业务 ID 是 `users.id`。网关日志、CRL、流水都用业务 ID。客服按登录 UUID 去对流水，会以为没扣。账本少错的是把「查错人」写成「没扣费」。

测库给测号用，不要另建用户打生产。对话老胡面板只写测库对话渠道，不是生图上游。

MCP OAuth 那列 `api_keys.source` 生产跑过，测库可能还没跑——staging 上「MCP 登录」失败，先看迁移，再看产品。

人少等的是把 staging 失败当成现网鉴权坏了。

Agent Chat 不写网站 PG。会话在 Durable Object SQLite。

分享链接只有索引，正文现场投影。dashboard 分享写口不要再写库。人打开分享页看到的是此刻的对话，不是冻在账本里的快照。账本少错的是把一场对话冻成订单。

运营 MCP 经 Hyperdrive `ops-pg` 点查生产。没有任意 SQL。JS 数组绑进 Postgres 要传它认得的字面量，否则 Hyperdrive 报畸形数组，人会以为只读库挂了。

人少等的是「只读库挂了」那一轮误报。

ApiRuna 独立 PG。`search_path=public` 必须钉死。

角色名撞遗留 schema 时，俄语站会读到空表。不要读 AICodeWith 的租户表。账本少错的是把国内用户写进俄语站。

D1 `zeus_memory` 是记忆真源。只同步短索引和教训，对话不进 D1。

飞书 bot 和 CLI 各挂一份工作副本。不要 SSH 直拷 volume，不要 `git push` 记忆。

十一月发版用空模板盖过一次记忆，就是因为真源还在 git 里。迁到 D1 之后，发版不再擦教训。人少等的是发版之后把教训再讲一遍。

连接串、内网 IP、密码不写这页。
