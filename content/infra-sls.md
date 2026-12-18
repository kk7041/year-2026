排障看阿里云 SLS，不要先翻业务库全表，也不要拿错 LogStore。

## 三份不要混

美西 `us-west-1`，Project `webnx-proxy-project-rust`：

| LogStore | 谁写 | 查什么 |
| --- | --- | --- |
| `aicodewith_agent` | Agent Chat Worker、生图 MCP forwarder | 会话、工具、MCP、`agent_kind` |
| `proxy_project` | Rust 网关 | `req_`、渠道、扣费、early_failure |
| `aicodewith_web` | dashboard 容器 stdout（Dokploy 自托管，TTL 30 天） | 控制台报错。不要拿 agent/gateway 口硬套 |

上海那些 Project 列得出名字，这份钥匙读不了。Agent Chat 报错走美西这两份。

## 怎么查

- 用户丢 `req_`：先 `proxy_project` 点查，再看扣费流水
- Agent 会话 / 工具失败：`aicodewith_agent`
- MCP：同一份，过滤 `agent_kind: mcp` 或对应 script 名
- dashboard 页面 / cron：`aicodewith_web`。官方画廊刷新看 `cron.pelican_gallery.refreshed`

zeus 内核有 `sls_query` 工具，直打美西 GetLogs。不要绑阿里云官方 SLS MCP 当生产排障入口。静态 AK，不要 profile 和静态钥匙同用。

风控页看原文已经改读库里的 `content_prefix`。support 不再打 SLS / 白名单 R2 拼完整上下文。
