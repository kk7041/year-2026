三种入口，同一份仓库。人从哪进来，决定他碰到哪张面。回不回得去飞书，是产品口径，不是部署巧合。

1. 交互式 CLI：终端里跑 `zeus`
2. 飞书 bot：Dokploy 项目 `tbug_zeus`，WebSocket 长连接，不需要公网 Webhook
3. Harness Web UI：和飞书 bot 同一只容器，浏览器打开 `https://harness.tbug.cc`

运行时配置永远 `~/.zeus/agent`（文件链到 `~/.aicodewith/zeus-agent/`）。`/app/agent` 只是镜像模板。仓库不含密钥明文。发版会换镜像，不会换这份配置。把配置烤进镜像，下一发就丢白名单。

飞书 bot 在 `tbug_zeus`。CLI 在另一只 `agnet` 容器，宿主机没有 `zeus` 命令。把两个容器当成一个，会在 CLI 里等飞书消息，或在 bot 里跑交互命令。网页 `harness.tbug.cc` 经 Traefik，橙云时按键出国。Mac 经隧道 `mac-ssh.tbug.cc`，不要走已经挂掉的 Mini LAN。合盖会睡，公开面和 SSH 一起断。连不上 Mac，经常不是钥匙坏了，是笔记本盖上了。
