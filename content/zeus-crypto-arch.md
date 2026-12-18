当时通道是 Telegram。人在那边说话，bot 用长轮询把消息拉回来。不是飞书 WebSocket。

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

可选 GMGN：行情和交易 API，资金操作要 Ed25519 私钥。这是仓名带 crypto 的原因，不是后来飞书管家的主路径。交易手和编码手写在一起，后来会分不清哪条是管家。

## 后来为什么拆仓

Telegram 适配器和飞书适配器不要写在一起。内核可以共用。入口不能共用。

十月 `kk7041/aicodewith-zeus` 重开：飞书长连接、D1 `zeus_memory`、Postgres `zeus_sessions`、同容器 DSH。网页在 `harness.tbug.cc`。`kk7041/zeus_crypto` 停在 Telegram 这一代，不要再往上堆 Harness。

七月的 `kk7041/Havliand_Agent` 仍是终端发行版。八月这条线把内核接到 Telegram。十月通道换成飞书。三份仓，三张面。不要合并。
