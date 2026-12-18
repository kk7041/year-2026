合 main 不等于现网已发。只点面板重新部署，可写层会在新进程起来之前没了。两套日程互不看见。同一条 cron 还在跑，就不要再开一轮。

![两套日程，发版先 snapshot](figures/zeus-ops.svg)

## 进程怎么起来

容器入口 `bin/zeus-entrypoint.sh`。先把 mcp 等链到 skill 卷，再 seed，再 dotenv，再 D1 startup。默认 bot：后台 `dsh-web.sh`，前台 `node dist/bot.js`。`ZEUS_MODE=cli` 就闲置。CLI 在另一只 `agnet` 容器。宿主机没有 `zeus` 命令。

`src/bot.ts` 顺序：配置快照 → 关机钩子 → 调度器 → 探活口 → 飞书长连接。Dokploy 项目 `tbug_zeus`。副本必须 = 1。长连接是集群模式。两份进程抢同一条飞书连接，群里会重复回。人会以为 bot 疯了，其实是副本数错了。

探活口 `src/health.ts` 只认 `GET /health`。没有对话 API。对话走 `harness.tbug.cc`。`:8787` 不是工作台。

## 两套日程

### `src/scheduler.ts`

飞书 cron 读 `~/.zeus/agent/schedules.json`。结果回飞书。croner 不等待 async。同一 id 还在 `runScheduledExclusively` 就跳过，打「上一轮还没结束」。两小时拉仓会两轮一起改记忆，就是这里没挡住。`schedules.json` 原子写：临时文件再 rename。软链写穿透到 store。时区默认上海。

模板三条：每两小时拉仓、每天早上扫飞书任务、每天 19 点日报。任务分类 `review` / `money` / `do`。套餐、折扣、赠送规则不要让值班的人拍，评论里交给能拍的人。SQL 和改代码仍走 `do`。

### 网页自动化

侧栏「自动化任务」是 DSH 官方日程。另一套文件、另一套触发。不要当成一台 cron。子代理也只在网页官方循环。

## 发版先 snapshot

### `src/agent-config-snapshot.ts`

进程内唯一这份日程：启动一次、每分钟、mcp / settings 变更、进程停再写一次。只拷活配置：mcp、settings、schedules、白名单、主题。**拒绝 `memory/`**。飞书适配器自己不 snapshot。关机钩子在 grace 等待之前再写一次。later SIGKILL 不能是丢掉 mcp.json 的那一次。

### `bin/zeus-release.py`

commit + push main 之后跑发版脚本。先 `snapshot_runtime_config()`，再调 Dokploy。Dokploy 重建会在新 entrypoint 之前毁掉可写层。D1 和 Postgres 不存 mcp.json。必须旧容器还活着时拷到卷。

只点面板 Redeploy，这一版会丢可写层上刚加的 server。插件热更走 `zeus-apply-plugins`，overlay `dsh/`，不信号飞书。合 main ≠ 现网已发。页面上了、cron 没跑、Worker 没发、zeus 没 deploy，是四种不同的「没上」。

运行时永远 `~/.zeus/agent`。`/app/agent` 只是镜像模板。有家目录 `mcp.json` 时，环境变量指到 `/app/agent` 也要让路。entrypoint 跳过记忆目录。十一月那次空模板盖过记忆，就是因为真源还在 git 里。

## 关机

`src/shutdown.ts`：先停接新活，再等 in-flight。默认 grace 20 秒。超时 abort，jsonl 再 sync，飞书回「这一轮被中断了」。entrypoint 给 bot 的等待比 grace 略长。二次 SIGTERM 会让网页跳过 dispose。

SLS 是内核工具 `sls_query`。直打美西 GetLogs。不要绑阿里云官方 MCP。不要先去上海。网页官方循环不绑这份工具。
