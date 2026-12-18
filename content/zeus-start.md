三种入口，同一份仓库。人从哪进来，决定他碰到哪张面。回不回得去飞书，是产品口径，不是部署巧合。

交互式 CLI：终端里跑 `zeus`。飞书 bot：Dokploy 项目 `tbug_zeus`，WebSocket 长连接，不需要公网 Webhook。Harness 网页：和飞书 bot 同一只容器，浏览器打开 `https://harness.tbug.cc`。首页能开，靠免 token 代理在 401 时补进程 token。模型走同一条 `ZEUS_*` 路由。聊框只换 model id。

人以为三个入口是三台机器。其实飞书和网页共一只容器，CLI 在另一只 `agnet` 容器。宿主机没有 `zeus` 命令。把两个容器当成一个，会在 CLI 里等飞书消息，或在 bot 里跑交互命令。

运行时配置永远 `~/.zeus/agent`。`/app/agent` 只是镜像模板。仓库不含密钥明文。发版会换镜像，不会换这份配置。把配置烤进镜像，下一发就丢白名单。人会看见 bot 丢 mcp、丢白名单，以为被攻击，其实是发版方式错了。合 main 不等于现网已发。发版脚本会先 snapshot 再调 Dokploy。不要只在面板上点重新部署。

飞书要 @ 才说话。人在群里要的是原帖下面那条回复。同一会话只跑最新一条。整句「停」只停。GitHub PR 会变成卡片。网页能看见飞书那场，但不能写回去。

记忆只读短索引。正文在 topics。规则追加 evolution 一条。对话进 `zeus_sessions`，不进 D1 `zeus_memory`。

Mac 经隧道 `mac-ssh.tbug.cc`，不要走已经挂掉的 Mini LAN。合盖会睡，公开面和 SSH 一起断。连不上 Mac，经常不是钥匙坏了，是笔记本盖上了。网页经 Traefik。橙云时按键出国。人以为网页卡了，其实是键在出国。

学到的：入口决定面。合 main 不等于现网已发。记忆不进 git。对话不进 D1。自动路由不按消息选渠道。
