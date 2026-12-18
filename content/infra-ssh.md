连哪台用哪把钥匙。钥匙送错，看起来像「又连不上」，其实是另一台机器在拒绝。

staging 日常用 `dokploy-local`。Termius 不认 OpenSSH ed25519，会直接 Authentication failed。同一台另备 PEM RSA `dokploy-termius`。面板自己还有一把 `dokploy-deploy`，给 Dokploy 拉代码，不要和本机那两把混。Mac 那把 `id_ed25519` 也能登阿姆斯特丹 VPS，十一月也进过 staging 的授权名单。容器回 Mac 走 `mac_ssh`，经 Cloudflare Access SSH，别名 `mac`。Linux 回 Mac 另有 `tbug@zeus-linux`。

飞书容器里生成过一把 `zeus-feishu-bot`。它在可写层，发版会丢。面板 SSH Keys 页还有一把 `tbug_zeus` RSA，标过 Hetzner。成员 API 看不到，本机没私钥。不要猜那台的地址。

别名写在 `~/.ssh/config`。`dokploy`、`dokploy-mergio`、`ny99x10-02` 是 staging。`dokploy-tailscale` 是同一台走 Tailscale。`mac` 走 `mac-ssh.tbug.cc`。局域网和 Tailscale 直连还在，隧道通了优先走隧道——合盖时直连也没用，但办公室里少一层 NAT。`mini` 经 Mac 跳。`spark` / `c2bf`、`spark2` / `afef`、`spark3` / `3b18` 是三台 DGX，用户名两台 `daneel`、一台 `fengyin`。官方安装脚本不能直接用。

`IdentitiesOnly=yes`。不要让 ssh-agent 把别的钥匙先送上去。agent 一乱送，staging 会当暴力，阿姆斯特丹会当陌生人。

宿主机没有 `zeus` 命令。`ssh dokploy` 之后进对应容器再打。飞书 bot 看项目 `tbug_zeus`。CLI 容器名带 `tbugprojectnewagent-agnet`。Harness 是 compose 服务。Termius 用启动片段进 CLI 容器，不要改 VPS 的 bashrc。非交互 SSH 也会读它，一改所有脚本都掉进容器，发版和 cron 一起坏。

容器里的 SSH 客户端在可写层。发版即重置：`openssh-client`、`cloudflared`、`~/.ssh` 全丢。持久化走 `/workspace/zeus-tools`，entrypoint 后台补齐。装东西前先问发版还在不在。收益是 bot 发完版仍能 `ssh mac`，不必每次手装。

私钥不进这页。
