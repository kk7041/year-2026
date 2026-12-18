「上了没」这一年被问过太多次。坏在三套发布被当成一套。

页面在洛杉矶 WebNX：Docker Swarm、本机 Dokploy、Traefik。不是阿姆斯特丹那台，也不是 staging `dokploy.mergio.dev`。dashboard 现网和 PR 预览都在这里。交 PR 等 `*.aicodewith.dev` Ready。不要等 Vercel。收益是预览和现网同一套编排，人不再拿 Hobby 日志当生产。

Worker 是另一闸。`aicodewith-agent` 过了 CI 才交给人。用户明确说合并发版，才 GitHub merge，再 `bash scripts/deploy-api.sh`。没有 cibot 自动审查、自动合 main、自动发 Worker。页面上了、cron 没跑、Worker 没发，对人是三种「没上」。

ApiRuna 更硬。前端跟 `main` 且自动发，合 main 就是打俄语站生产。网关是独立应用。不要用 AICodeWith 那套「先预览再升」去理解它。

zeus 自己也为此改过发版。飞书 bot 和 Harness 同一只容器，副本必须 1——两个进程抢飞书长连接，群里会重复回。记忆、对话、skill、代码都在卷上。`/app` 只是镜像模板。发版跑脚本：先把当前配置写到已有卷，再调 Dokploy。只在面板点重新部署，可写层在新进程起来之前就没了。人会看见 bot 丢 mcp、丢白名单，以为被攻击，其实是发版方式错了。

机器和钥匙见后面。这里只记一件事：发版路径按产品切开，收益是「以为上了」变少。
