SSH 通了先看主机名。这一年好几次事故，是人连对了协议、连错了机器。

生产在洛杉矶 WebNX：Docker Swarm、本机 Dokploy、Traefik。

网关、dashboard、Postgres、Redis 在这里。阿姆斯特丹那台搬瓦工不是它。

staging `dokploy.mergio.dev` 也不是它。在 staging 上改限额，现网用户看不见；在阿姆斯特丹上找账本，账本根本不在。

人少等的是「改了为什么没生效」的第二次 SSH。账本少错的是在测库上改生产限额。

staging 那台养测库、ApiRuna、CLI `agnet`、飞书 bot `zeus`、Harness。

飞书 bot 是 Dokploy 项目 `tbug_zeus`，Dockerfile，不走 compose，副本必须 1。

CLI 是另一个项目，容器 sleep，SSH 进去再打 `zeus`。把两个容器当成一个，会在 CLI 里等飞书消息，或在 bot 里跑交互命令。

人少等的是群里重复回复。账本少错的是把 CLI 测调用写进飞书会话。

Harness 是项目 `tbug_harness`。`harness.tbug.cc` 薄代理进网页。

它和飞书 bot 后来进了同一只容器，但进程不是同一个。网页对话不能回进飞书。

这是产品口径，也是机器口径。人少等的是「我在网页里回了，群里怎么没有」。

个人 VPS 在阿姆斯特丹，BandwagonHost，面板 KiwiVM。`api.tbug.cc`、Reality、节点页在这。

内存打满时 SSH 能接但 banner 空，只能去 KiwiVM Restart。

普通重启卡住再强杀。不要拿 `dokploy-local` 登这台，会拒绝。

也不要把它当生产。人少等的是对着空 banner 再试一把钥匙。

账本少错的是拿个人 VPS 当账本。

MacBook 是隧道源站。企微解密、cloudflared、sshd、Try Omarchy 都在本机。

容器经 Cloudflare 回来。Mac Mini 曾经跑 Codync，十二月连不上。

DGX Spark 三台在局域网，只在说连 Spark 时才 SSH。NCCL 和烤机是另一件事，不是管家的生产路径。人少等的是把训练机当客服入口。

拆掉的也写在这里，免得重建。VPS 嵌网页桌面打字卡，Dokploy `tbug_omarchy` 整套拆了。

Swarm 上的 `tbug-dsh` 上线当天就下。Cloudflare 隧道 `havliand` 一直 inactive，后来删了。

企微库 rsync 进 VPS，Mac 上行太慢，方案放弃。洛杉矶 16clouds 那台 `known_hosts` 里有过，TCP 22 通但不吐 banner，不要当 Hetzner，也不要当 staging 源站。人少等的是重建一套打字卡的桌面。
