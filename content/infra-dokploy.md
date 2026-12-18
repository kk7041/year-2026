Dokploy 有两套，不要拿成员 API 当上帝视角。

## 生产

洛杉矶 WebNX。dashboard 现网和 PR 预览都在这里。交 PR 等 `*.aicodewith.dev`。Vercel `exit-sea` 只留旧项目。

SLS `aicodewith_web` 吃的是这套容器 stdout，TTL 30 天。

## staging `dokploy.mergio.dev`

面板成员 key 只见项目 `aicodewith` / `galoro`。`server.all` 401。飞书 bot、Harness、CLI `agnet` 全量改 env / 域名 / 挂载，走 SSH + 面板库。

| 项目 | 应用 | 备注 |
| --- | --- | --- |
| `tbug_zeus` | `zeus`，Dockerfile | 飞书 bot。成员 API 看不到。域名 `bot.tbug.cc` |
| `tbug_harness` | compose `harness` | `harness.tbug.cc`。`env_file` 必须相对路径 `.env` |
| `tbug_project_new_agent` | `agnet` | CLI。已进成员可见列表，能 `application.deploy` |
| `apiruna` | `apiruna-next` + `apiruna-proxy` | 合 main 打 `apiruna.ai`。老 Vite 站 autoDeploy 关着 |
| `tbug_omarchy` | 已删 | 不要重建 |

挂载 `POST /api/mounts.create` 必带 `serviceType=application` + `serviceId`。只传 `applicationId` 会建孤立挂载，容器里看不见。

测试库 `test_claude_code` 和 SSH 同机不同口。别把 SSH 端口当数据库。生产 `claude_code` 不在这台。

面板自己的库是 `dokploy-postgres`。改应用 env 走 `@dokploy/server`，不要直接 UPDATE 面板库里的密文。

## 发版

飞书 bot / Harness 改 `src/` 必须重建镜像。只改 `dsh/<插件>/` 可以 overlay。跑 `zeus-release.py deploy`：先把当前 `mcp.json` / settings / schedules / 白名单写到已有卷，再调 Dokploy。面板点重新部署会在新进程起来前清掉可写层。

Harness 登录框已拆。Traefik 里 basicAuth 名字还在，定义换成无害 headers，file provider 热加载。URL 即入场券。不要再 `docker compose -f compose.vps.yaml up`。

宿主机 inotify 默认 128 会被现网占满，dnsmasq 报 `Too many open files`。已经调到 1024，不要调回去。
