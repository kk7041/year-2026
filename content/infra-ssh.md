连哪台用哪把钥匙。钥匙送错，看起来像「又连不上」，其实是另一台机器在拒绝。

人少等的是对着拒绝再试三把。账本少错的是连进测库却以为在改生产。

staging 日常用 `dokploy-local`。Termius 不认 OpenSSH ed25519，会直接 Authentication failed。

同一台另备 PEM RSA `dokploy-termius`。面板自己还有一把 `dokploy-deploy`，给 Dokploy 拉代码，不要和本机那两把混。

Mac 那把也能登阿姆斯特丹 VPS，十一月也进过 staging 的授权名单。

容器回 Mac 走 `mac_ssh`，经 Cloudflare Access SSH，别名 `mac`。

Linux 回 Mac 另有专用那把。私钥不进这页。

飞书容器里生成过一把 `zeus-feishu-bot`。它在可写层，发版会丢。

面板 SSH Keys 页还有一把 `tbug_zeus` RSA，标过 Hetzner。

成员 API 看不到，本机没私钥。不要猜那台的地址。人少等的是「Hetzner 在哪」的一轮空转。

别名写在配置里。`dokploy`、`dokploy-mergio` 是 staging。

`dokploy-tailscale` 是同一台走 Tailscale。`mac` 走 `mac-ssh.tbug.cc`。

局域网和 Tailscale 直连还在，隧道通了优先走隧道——合盖时直连也没用，但办公室里少一层 NAT。

`mini` 经 Mac 跳。`spark`、`spark2`、`spark3` 是三台 DGX Spark，用户名两台一套、一台另一套。

官方安装脚本不能直接用。只在说连 Spark 时才连。

`IdentitiesOnly=yes`。不要让 ssh-agent 把别的钥匙先送上去。

agent 一乱送，staging 会当暴力，阿姆斯特丹会当陌生人。人少等的是被当成暴力之后的冷却。

账本少错的是用生产钥匙去碰个人 VPS。

宿主机没有 `zeus` 命令。SSH 进 staging 之后进对应容器再打。

飞书 bot 看项目 `tbug_zeus`。CLI 容器名带 agnet。

Harness 是 compose 服务。Termius 用启动片段进 CLI 容器，不要改 VPS 的 bashrc。

非交互 SSH 也会读它，一改所有脚本都掉进容器，发版和 cron 一起坏。人少等的是 cron 突然进了交互壳。

容器里的 SSH 客户端在可写层。发版即重置：客户端、`cloudflared`、本机钥匙全丢。

持久化走工作卷，entrypoint 后台补齐。装东西前先问发版还在不在。

收益是 bot 发完版仍能 `ssh mac`，不必每次手装。人少等的是发版之后再装一遍 SSH。
