三种入口，两套循环，两份真源。人从哪进来，走哪一层。回不回得去飞书，是产品口径。

模型走同一条环境路由。网页入口是免 token 代理。细节在「转发 / 自动路由」。侧栏插件和 worktree 在「网页壳」。日程和发版在「运行时」。

![zeus 三种入口两套循环](figures/zeus-arch.svg)

飞书和 CLI 共用 Pi 内核。网页走官方 `agent-loop`。对话都进 `zeus_sessions`。教训只进 `zeus_memory`。禁止第二份 `createAgentSession`、第二份 prompt / d1-memory / proxy-retry。运行时不要读 `/app/agent`。

## 入口

### 飞书

Dokploy 项目 `tbug_zeus`。`src/feishu-receive.ts` 吃长连接事件。普通群要 @，话题群 `AWC_问题` 不 @ 也回。私聊全收。去重 2000 条 message id。白名单每次消息重读文件和环境变量，改名单不用重启。未授权的人收到自己的身份标识，须是本应用的 open_id。对话走飞书长连接，不走公网 Webhook。

### 终端

entrypoint 闲置，SSH 进 `agnet` 再跑 `zeus`。宿主机没有这命令。`bin/zeus` 是打过补丁的 pi 二进制。口号补丁在 `patch-pi-brand.py`，mise 升级会盖回去，每次启动再打一次。

### 网页

同一只飞书容器里的 Harness，浏览器打开 `harness.tbug.cc`。能看见飞书那场，不能把网页那场写回去。首页能开，靠 `dsh-web-proxy` 在 401 时补 launch token。

## 内核

### `src/kernel/session.ts`

飞书和 cron 开 Pi 会话。`createZeusRuntimeSession` 调 Pi 建会话。CLI 是独立 `pi` 二进制，配置目录同一份 `~/.zeus/agent`。网页不走这里。`session.prompt` 包一层 `withZeusMemory`。MCP 工厂必挂。loader reload 失败只打 `session continues`。

系统提示走 `buildZeusSystemPrompt(surface)`。附录按飞书 / CLI / 网页换。改 `agent/APPEND_SYSTEM.md` 不会进会话。身份和闸门写在内核 prompt。

工具白名单故意很小：`read` / `bash` / `edit` / `write` / `grep` / `find` / `ls`，外加 `tool_search`、`mcp__*`、`sls_query`。和 `kk7041/Havliand_Agent` 同一批名字。工具表做大，人会把管家当成万能壳。`glob` / `read_image` 不要再 wrap 进模型。

### MCP deferred

四个 server 默认 `exposure=deferred`：github、生图、social、wecom。不进每轮 tools。先 `tool_search` 再 `mcp__*`。改回 `direct`，每轮 tools 再胀。allowlist 必须带 `tool_search`。

Pi 读 `getAgentDir()`，不是会话的 `agentDir`。必须设 `PI_CODING_AGENT_DIR` 指向 `~/.zeus/agent`。缺 token 时那个 HTTP server 连不上，会话仍立。网页官方循环不读这份 `mcp.json`。没有 `mcp__*` 是预期。

改 `mcp.json` / `settings.json` 约 2 秒：空闲才 `session.reload()`，忙轮等结束再 reload，不 abort 正在跑的回合。指纹不管 MEMORY.md。

排障 SLS 是内核工具 `sls_query`，直打美西 GetLogs。不要绑阿里云官方 MCP。中转失败飞书 / CLI 走内核 `proxy-retry`。网页用 DSH `llm-retry`。不要混。

abort 停在半截 tool call 时，`closeUnansweredToolCalls` 给尾巴补 error result。否则下一轮历史被拒。网页 interrupted closer 是官方循环，不是这份。

HMR 只覆盖 `dsh/`。改 `src/kernel` 必须 `npm run build` 或发版，而且只影响飞书和 CLI。网页循环是 npm 里的官方 `agent-loop`，插件热更新换不了它。
