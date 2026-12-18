zeus 的 Telegram 前身。当时还叫 zeus，通道是 Telegram 长轮询，不是飞书。

仓：`kk7041/zeus_crypto`（私有）。2026-08-20 建仓。

它干什么。终端里跑 `zeus`，或在 Dokploy 里养一只 Telegram bot。后端已经是 `@earendil-works/pi-coding-agent`。可选 GMGN 行情和交易，所以仓名带 crypto。那不是后来飞书管家的主路径。

为什么要单独留下。Telegram 适配器和飞书适配器不要写在一起。十月 `kk7041/aicodewith-zeus` 重开：飞书长连接、D1 记忆、Postgres 会话、同容器 Harness。这个仓停在 Telegram 这一代。不要再往上堆网页。

2026：4 次 commit，0 个 PR。提交少，不是没做成。是通道换了，仓就该停。
