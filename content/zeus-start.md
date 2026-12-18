三种入口，同一份仓库。

1. 交互式 CLI：终端里跑 `zeus`
2. 飞书 bot：Dokploy / Docker，WebSocket 长连接，不需要公网 Webhook
3. Harness Web UI：和飞书 bot 同一只容器，浏览器打开 `https://harness.tbug.cc`

运行时配置永远 `~/.zeus/agent`（文件链到 `~/.aicodewith/zeus-agent/`）。`/app/agent` 只是镜像模板。仓库不含密钥明文。
