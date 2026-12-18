网关这一年补的是「过钱」和「别把上游错误直接丢给用户」。

- 渠道路由和 fallback
- 缺价拒绝、探活成功定义和业务成功一致
- sanitize 递归，provider 配错保路径
- clippy `-D warnings` 进 CI，红了单测跳过

学到的：Agent 永远向上兼容网关，不让网关为 Agent 改协议。新 `service_type` 过钱清单不能漏。
