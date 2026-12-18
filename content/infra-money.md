过钱的路径在网关和 dashboard，不在 Worker。Worker 只拿用户 Agent Key 打网关。

## 账本

账本币种是 CNY。Stripe 可以收 USD，入账按汇率换成 CNY，美元单不开票。微信拆两家商户，回调按证书认下单那家。加密货币走 NOWPayments，默认关，只对自定义人民币余额，不能退、不能补开。

金额不用浮点。用户 4xx 和上游账要拆开。缺价拒绝。探活成功定义和业务成功一致。

## 不要写进公开页的

具体商户号、回调密钥、测试账号、订单号样本。这里只记合同：哪条路过钱、哪条路不过钱。

Agent Chat 不是扣费 bug 的第一怀疑对象。GPT 同会话工具循环 miss cache，先看 Worker 有没有 `prompt_cache_key`、时钟有没有写进 `instructions`。
