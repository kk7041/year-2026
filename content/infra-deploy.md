## 生产在哪

洛杉矶 WebNX，Docker Swarm + 本机 Dokploy + Traefik。不是阿姆斯特丹那台，也不是 staging `dokploy.mergio.dev`。

dashboard 现网和 PR 预览都在 Dokploy。交 PR 等 `*.aicodewith.dev` Ready。不要等 Vercel。

ApiRuna 是另一套 Dokploy 项目：前端 `apiruna-next` 跟 `main` 且 autoDeploy，合 main 就是打 `apiruna.ai`。网关是独立应用，不在 dashboard 仓。

## zeus 自己

飞书 bot 和 Harness 同一只容器，副本数必须 1。卷：

| 卷 | 路径 | 真源 |
| --- | --- | --- |
| `zeus-memory` | `~/.zeus/agent/memory` | D1 |
| `zeus-sessions` | `~/.zeus/sessions` | Postgres `zeus_sessions` |
| `zeus-dsh` | `~/.dsh` | 网页热缓存 |
| `zeus-skill` | `~/.aicodewith` | skill / mcp.json |
| `zeus-code` | `/workspace` | 业务仓 |

`/app` 是镜像模板。发版跑 `zeus-release.py deploy`，先把 mcp.json / settings / 白名单写到已有卷上再调 Dokploy。只在面板点重新部署，可写层在新进程起来之前就没了。

项目清单、挂载坑、inotify、Harness 拆登录，见「Dokploy」。机器和钥匙见「机器」「SSH」。

## 发 Worker

`aicodewith-agent` 过了才交给人。用户明确说合并发版才 GitHub merge + `bash scripts/deploy-api.sh`。没有 cibot 自动审查、自动合 main、自动发 Worker。
