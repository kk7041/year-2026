Redis 不是第二份 Postgres。生产那份是 TCP，和 `claude_code` 同机。

## 干什么

| 键 / 用途 | 谁写 | 挂了会怎样 |
| --- | --- | --- |
| 用户并发槽 | 网关 | 进渠道前 429 `concurrency_limited`，不写 CRL |
| `apk:{key_hash}` | 鉴权缓存 | 改限额 / 黑名单不会立刻生效，TTL 大约 30 秒。staging 先 DEL |
| MCP OAuth 授权码 | dashboard | 独立连接。挂了 503，不降级成内存 |
| 渠道 / 分钟桶 | 网关热路径 | 再 rollup 进 PG |

不要配 `UPSTASH_REDIS_REST_*`。那是旧方案。

`key set-active` 会清鉴权缓存。只改 `api_keys` 限额字段不会。Key 显式锁了 `channel_codes` / 档位时不读不写用户渠道缓存。

ApiRuna 有自己那份 Redis，不要和生产这份混。
