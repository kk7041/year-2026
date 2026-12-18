## 当时怎么走

```
Telegram 消息
        │
        ▼
 长轮询（不是飞书 WebSocket）
        │
        ▼
 Pi coding-agent session
        │
        ▼
 /workspace 工具
```

白名单是 `TELEGRAM_ALLOWED_CHAT_IDS`。VPS 不能直连 Telegram 时走 `HTTP_PROXY`。容器启动跑 `node /app/dist/bot.js`。

可选 GMGN：行情和交易 API，资金操作要 Ed25519 私钥。这是仓名带 crypto 的原因，不是后来的飞书管家主路径。

## 后来为什么拆仓

Telegram 适配器和飞书适配器不要写在一起。十月 `aicodewith-zeus` 重开：飞书长连接、D1 记忆、Postgres 会话、同容器 DSH。`zeus_crypto` 停在 Telegram 这一代，不要再往上堆 Harness。
