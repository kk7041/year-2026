不要把几份库当成一台。Harness 里「你的 PG」是对话库，不是生产账本。

## 地图

| 库 | 在哪 | 干什么 | 别当成 |
| --- | --- | --- | --- |
| `claude_code` | 生产 Swarm，和 Redis 同机 | 用户、Key、余额、订单、渠道、模型卡片 | 测库、zeus 对话 |
| `test_claude_code` | staging 宿主机，和 SSH 不同口 | 可写测网关 / 测上游 | 生产 |
| `payload_cms` | 和生产 PG 同机 | CMS 文档 / 导航 | `claude_code` |
| Redis | 和生产 PG 同机，TCP | 限流、鉴权缓存、MCP OAuth 授权码 | Upstash |
| `zeus_sessions` | Dokploy Postgres | 飞书 / cron / web / Harness 对话 | 生产库、D1 |
| D1 `zeus_memory` | 个人 Cloudflare | 记忆真源 | 对话 |
| Hyperdrive `ops-pg` | 运营 MCP | 只读点查生产 | 任意 SQL |
| ApiRuna PG + Redis | 独立 Dokploy 项目 | 俄语站 | aicodewith 主库 |
| Agent DO SQLite | Cloudflare Durable Object | Agent Chat 历史 | 网站 Postgres |

连接串、内网 IP、密码不写这页。

## 生产 `claude_code`

PG 15。业务表在 `public`，不是 `dev`。查用量换这个库名，别当测试库。

排障账号 `yongxing` 全库只读：非 superuser，无 CREATE / INSERT / UPDATE / DELETE。`search_path` 先走 `owner_read`。`users` / `api_keys` / `balance_transactions` / `third_party_keys` 对 `public` 直接 SELECT 会被拒，走 `owner_read.*` 视图。视图能看余额和用户，看不到明文 Key、密码、渠道钥匙。`dev` schema 有一批 view，这个角色没有 USAGE。

两套用户 ID：登录 UUID 在 `users.supabase_user_id`；业务 ID 是 `users.id`。网关日志、CRL、流水都用业务 ID。

改模型卡片、价格、封号走运营后台 JSON，不要直接改 PG。生产写操作先查现值、给 diff、确认再提交。

Harness 侧栏「排障」才连这份库。包装是 `dbq`，只读点查，禁止全表扫。cwd 叫排障不等于线上排障专区。

## 测库 `test_claude_code`

staging 那台，可写。dashboard 和管理后台本地 `.env` 指这里。旧生产机上的同名口不再当测试库。

测 BeatAPI、测上游、测扣费用测号，不要另建用户，不要打生产。对话老胡面板只写测库对话渠道，不是生图上游。测库迁移和生产不是同一份：MCP OAuth 的 `api_keys.source` 生产跑过，测库可能还没跑。

## Redis

TCP Redis，和生产 PG 同机。`REDIS_URL` 那套：限流槽、Key 鉴权缓存 `apk:{key_hash}`（TTL 短，改限额不会自己失效）、MCP OAuth 授权码。挂了 503，不降级。不要再配 Upstash REST 给 MCP。

网关自己的并发 429 发生在进渠道循环之前，不写 `channel_request_log`，只在 SLS。流式一组好 body 就放 Redis 槽，墙钟还在跑，按时间重叠能超过 `max_concurrent`。

Key 锁了渠道档位会绕过用户级白名单和 Redis 缓存。账户关了特价不生效，先看这把 Key 自己的锁。

## CMS `payload_cms`

和生产 PG 同机，另一份库。应用角色 `payload_cms_rw` 连接上限 80。文档站 SSG 必须限流，否则预渲染随机 500。

`yongxing` 在这份库上可写，角色全局仍是只读，`claude_code` 仍只读。别混。本地验收另有 `payload_cms_docs`。`nav-groups` 无公开写入，脚本直连 Postgres。

## zeus 自己的两份

对话和记忆绝对不能混。

`zeus_sessions`：Dokploy Postgres，表 `sessions` + `session_events`，kind 是 `feishu` / `cron` / `web` / `harness`。本地 jsonl 和 `index.sqlite` 是热缓存。环境变量 `ZEUS_DATABASE_URL`，不设才退 sqlite。没有 `FOR UPDATE`。痛点是列表全表计数和 JSONB 排序，不是生产锁竞争。问「你的 PG 锁」不要先打 `claude_code`。

D1 `zeus_memory`：Markdown 记忆。表 `documents` + `revisions`。只同步短索引和教训，对话不进 D1。凭据 `TBUG_CLOUDFLARE_*`。飞书 bot 和 CLI `agnet` 各挂一份工作副本，真源都是 D1。不要 SSH 直拷 volume，不要 `git push` 记忆。

## Agent Chat 不写网站 PG

会话在 Durable Object SQLite。分享链接元数据在 SessionIndex KV，正文现场投影，不冻进 Postgres。dashboard 分享写口不要再写库。

运营 MCP 经 Hyperdrive 点查生产。没有任意 SQL。JS 数组绑 `ANY($1::text[])` 要传 PG `{a,b}` 字面量，否则 Hyperdrive 报 malformed array literal。

## ApiRuna

独立 PG + Redis，`search_path=public` 必须钉死。不要读 aicodewith 的 `tenant_domains`。
