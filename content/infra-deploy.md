「上了没」这一年被问过太多次。坏在三套发布被当成一套。

页面在洛杉矶 WebNX：Docker Swarm、本机 Dokploy、Traefik。

不是阿姆斯特丹那台，也不是 staging `dokploy.mergio.dev`。

dashboard 现网和 PR 预览都在这里。交 PR 等 `*.aicodewith.dev` Ready。不要等 Vercel。

Vercel 预览看起来像现网，钱却不在那。人合完 main 以为上了，客服按 Runtime Logs 查，查到的是旧站。

迁到 Dokploy 之后，预览和现网同一套编排。人少等的是「去哪等绿灯」的第二次解释。合 main 仍不等于现网已发。

Worker 是另一闸。`aicodewith-agent` 过了 CI 才交给人。

用户明确说合并发版，才 GitHub merge，再 `bash scripts/deploy-api.sh`。

没有 cibot 自动审查、自动合 main、自动发 Worker。页面上了、cron 没跑、Worker 没发，对人是三种「没上」。

人问「上了没」，先问是哪一种。账本少错的是把预览站的一次成功调用当成现网已改价。

ApiRuna 更硬。前端跟 `main` 且自动发，合 main 就是打俄语站生产。

网关是独立应用。不要用 AICodeWith 那套「先预览再升」去理解它。

人少等的是俄语站再走一遍国内预览。账本少错的是把国内测库的开关当成俄语站已开。

zeus 自己也为此改过发版。飞书 bot 和 Harness 同一只容器，副本必须 1——两个进程抢飞书长连接，群里会重复回。

记忆、对话、skill、代码都在卷上。`/app` 只是镜像模板。

发版跑脚本：先把当前配置写到已有卷，再调 Dokploy。只在面板点重新部署，可写层在新进程起来之前就没了。

人会看见 bot 丢 mcp、丢白名单，以为被攻击，其实是发版方式错了。人少等的是「skill 被删了」那一轮误报。

Harness 的 env 文件必须相对路径。绝对路径在 Dokploy 容器里看不见，发版会带着空环境起来。

人看见的是「登得上、干不了」。不要再在宿主机裸 compose。

机器和钥匙见后面。这里只记一件事：发版路径按产品切开，收益是「以为上了」变少。
