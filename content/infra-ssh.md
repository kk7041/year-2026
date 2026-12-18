连哪台用哪把钥匙。私钥不进 git、不进这页。

## 钥匙

| 钥匙 | 给谁 | 注意 |
| --- | --- | --- |
| `dokploy-local` | staging 宿主机，OpenSSH ed25519 | 日常 `ssh dokploy` |
| `dokploy-termius` | 同一台，PEM RSA | Termius 不认 OpenSSH ed25519，会 `Authentication failed (publickey)` |
| 面板 `dokploy-deploy` | Dokploy 自己部署用 | 别和本机那两把混 |
| Mac `id_ed25519` | Mac → Linux、阿姆斯特丹 VPS | 2026-11-05 也在 staging `authorized_keys` |
| `mac_ssh` | 容器 → Mac，走 Cloudflare Access SSH | 容器 `Host mac` |
| `tbug@zeus-linux` | Linux → Mac 免密 | 指纹在 Mac `authorized_keys` |
| 飞书容器 `zeus-feishu-bot` | 发版会丢 | 在可写层 `/root/.ssh`，没挂卷 |

面板 SSH Keys 页还有一把 `tbug_zeus` RSA，标过 Hetzner。成员 API 看不到，本机没私钥，那台公网 IP 未知。不要猜。

## 别名

容器和 Mac 的 `~/.ssh/config`：

- `dokploy` / `dokploy-mergio` / `ny99x10-02` → staging 宿主机
- `dokploy-tailscale` → 同一台 Tailscale
- `mac` → Cloudflare 隧道 `mac-ssh.tbug.cc`（`cloudflared access ssh`）
- `mac-lan` / `mac-tailscale` → 曾经的局域网和 Tailscale 直连，隧道通了优先走 `mac`
- `mini` → Mac Mini。容器没有 Mini 钥匙，Harness 经 Mac 再 `ssh mini`
- `spark` / `c2bf`、`spark2` / `afef`、`spark3` / `3b18` → 三台 DGX。用户名两台 `daneel`、一台 `fengyin`。官方 `setup.sh` 不能直接用

`IdentitiesOnly=yes`，指定那把钥匙。不要让 ssh-agent 把别的钥匙先送上去。

## 进容器

宿主机没有 `zeus` 命令。`ssh dokploy` 之后 `docker exec` 进对应容器再打。

- 飞书 bot：项目 `tbug_zeus`
- CLI：容器名带 `tbugprojectnewagent-agnet`
- Harness：compose 服务 `dsh`

Termius 用 Startup Snippet 进 CLI 容器，不要改 VPS `/root/.bashrc`。非交互 SSH 也会读 bashrc，一改所有脚本都掉进容器。

## 容器里的 SSH

可写层发版即重置：`openssh-client`、`cloudflared`、`~/.ssh` 全丢。持久化走 `/workspace/zeus-tools`，entrypoint 后台跑 `zeus-bootstrap.sh`。装东西前先问发版还在不在。
