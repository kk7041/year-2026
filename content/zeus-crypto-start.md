两种形态：终端 `zeus`，或 Dokploy 里的 Telegram bot。当时还叫 zeus，通道是 Telegram 长轮询，不是飞书。

后端已经是 Pi coding-agent。可变配置抽成环境变量，仓库不含密钥。可选 GMGN：行情和交易。仓名带 crypto，是因为这一手，不是因为后来的飞书管家。

十月 `aicodewith-zeus` 接了这条线，通道换成飞书和 Harness。Telegram 适配器和飞书适配器不要写在一起。这个仓停在 Telegram 这一代，不要再往上堆网页。
