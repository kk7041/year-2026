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

白名单是聊天名单。VPS 不能直连 Telegram 时走代理。容器启动跑编译后的 bot。

人以为换通道只是换 SDK。长轮询和飞书长连接不是同一件事。Webhook、话题帖、原帖回复、abort 队列，都是后来飞书那一层才有的。写在这个仓里，Telegram 这一代会背上飞书的群语义。

可选 GMGN：行情和交易 API，资金操作要密钥。这是仓名带 crypto 的原因，不是后来飞书管家的主路径。交易手和编码手写在一起，后来会分不清哪条是管家。人问「帮我改这个仓」，不该先碰到下单。

Telegram 适配器和飞书适配器不要写在一起。内核可以共用。入口不能共用。

十月 `kk7041/aicodewith-zeus` 重开：飞书长连接、D1 `zeus_memory`、Postgres `zeus_sessions`、同容器 DSH。网页在 `harness.tbug.cc`。`kk7041/zeus_crypto` 停在 Telegram 这一代，不要再往上堆 Harness。

七月的 `kk7041/Havliand_Agent` 仍是终端发行版。八月这条线把内核接到 Telegram。十月通道换成飞书。三份仓，三张面。不要合并。人以为并回去会少维护。并回去之后，Telegram 白名单、飞书话题、网页 worktree 会抢同一份会话。群里会回错面。
