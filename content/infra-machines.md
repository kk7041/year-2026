不要把几台机当成一台。SSH 通了先看主机名和干什么，再动手。

## 现在还在的

| 谁 | 在哪 | 干什么 | 别当成 |
| --- | --- | --- | --- |
| 生产 Swarm | 洛杉矶 WebNX | Docker Swarm + 本机 Dokploy + Traefik。网关、dashboard、PG、Redis | 阿姆斯特丹、staging |
| staging Dokploy | `dokploy.mergio.dev` 那台 | 测库、ApiRuna、CLI `agnet`、飞书 bot `zeus`、Harness | 生产 PG |
| 飞书 bot | Dokploy 项目 `tbug_zeus`，Dockerfile，不走 compose | 飞书长连接，副本必须 1 | CLI 容器 |
| CLI zeus | 项目 `tbug_project_new_agent`，应用 `agnet`，`ZEUS_MODE=cli` | 容器 sleep，SSH 进去再打 `zeus` | 飞书 bot |
| Harness | 项目 `tbug_harness`，compose | `harness.tbug.cc`，薄代理 3081→3080 | 飞书 bot 进程 |
| 个人 VPS | 搬瓦工 / BandwagonHost，阿姆斯特丹，KiwiVM | `api.tbug.cc`、Reality 443、80 节点页 | 生产、staging、Hetzner |
| MacBook | 本机用户 `tbug` | 企微解密、cloudflared 隧道、sshd、Try Omarchy | 容器 |
| Mac Mini | daneel | 曾经跑 Codync。2026-12-18 连不上 | 别人家的 Mini |
| DGX Spark ×3 | 局域网 GB10 | 只在说连 Spark 时才 SSH。NCCL / 烤机 | Mini |

## 已经拆掉的

- Dokploy `tbug_omarchy`：VPS 嵌网页桌面。打字卡，没啥用。DNS `omarchy-vps`、Access、Traefik 路径、插件一起拆。不要再在 VPS 上嵌桌面。Mac `omarchy.tbug.cc` 还在。
- Swarm 服务 `tbug-dsh`：上线当天就下。volume 和 Traefik 文件都删了。
- Cloudflare 隧道 `havliand`：一直 inactive，2026-11-26 删。DNS 上没有它的 `*.cfargotunnel.com`。
- `wecom-files.tbug.cc`、`home-pc-ssh`。
- 企微库 rsync 进 VPS：Mac 上行太慢，方案放弃。

## 不要混的死机

洛杉矶 16clouds 那台 `known_hosts` 里有过。TCP 22 通但不吐 SSH banner。不要当 Hetzner，也不要当 `dokploy.mergio.dev` 源站。`dokploy-local` 钥匙登阿姆斯特丹那台是 `Permission denied`。

阿姆斯特丹内存打满时 SSH 能接但 banner 空。只能 KiwiVM Restart；普通 Restart 卡住再 Kill / Force stop 再 Start。
