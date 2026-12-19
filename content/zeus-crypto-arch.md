当时消息通道是 Telegram。人在 Telegram 里发消息，bot 用长轮询把消息拉回来，而不是飞书 WebSocket。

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

## 运行与权限

访问控制靠聊天白名单；VPS 无法直连 Telegram 时走代理转发；容器启动后直接运行编译好的 bot。

## 为什么不把飞书写进来

长轮询和飞书长连接不是一回事。Webhook、话题帖、原帖回复、abort 队列，都是后来飞书那一层才有的群语义。如果硬写进这个仓，Telegram 这一代会背上沉重的飞书逻辑。

可选的 GMGN 行情与交易 API（资金操作需要私钥）是仓名带 `crypto` 的原因，但它不是后来飞书管家的主路径。把交易手和编码手写在一起，人问“帮我改这个仓”时很容易误触下单。

## 三份仓、三张面

Telegram 适配器和飞书适配器不要写在一起。内核可以共用，入口不能共用：

1. 七月 `kk7041/Havliand_Agent`：终端发行版。
2. 八月 `kk7041/zeus_crypto`：把内核接到 Telegram。
3. 十月 `kk7041/aicodewith-zeus`：重开独立仓库，换成飞书长连接、D1 `zeus_memory`、Postgres `zeus_sessions`、同容器 DSH 与网页工作台 `harness.tbug.cc`。

三份仓不要合并。强行并回去之后，Telegram 白名单、飞书话题和网页 worktree 会抢同一份会话，群里会回错面。
