网关这一年补的是「过钱」和「别把上游错误直接丢给用户」。

- 渠道路由和 fallback
- 缺价拒绝、探活成功定义和业务成功一致
- sanitize 递归，provider 配错保路径
- clippy `-D warnings` 进 CI

账本在生产 PG `claude_code`，限流槽在同机 Redis。测上游打 `test_claude_code`，不要写生产。日志进 SLS `proxy_project`。用户丢 `req_` 先点查这份，再看扣费流水。网关自己的并发 429 不写 `channel_request_log`。全员抓包是独立私有 R2，AES 信封，失败不写本地盘。

学到的：Agent 永远向上兼容网关，不让网关为 Agent 改协议。新 `service_type` 过钱清单不能漏。
