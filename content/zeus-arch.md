三种入口，一份仓库。人从哪进来，走哪一层。回不回得去飞书，是产品口径。

```
飞书私聊 / 群 / 话题帖          终端 `zeus`              浏览器 harness.tbug.cc
        │                            │                            │
        ▼                            ▼                            ▼
 src/feishu-receive.ts          Pi CLI                     DSH agent-loop
        │                            │                            │
        ▼                            ▼                            ▼
 src/kernel/session.ts          src/kernel/session.ts      官方工具 + llm-retry
        │                            │                            │
        └────────── Pi session.prompt ──────────┘                 │
                        │                                         │
                        ▼                                         ▼
              ~/.zeus/sessions/*.jsonl                   ~/.dsh/sessions/*.jsonl.zstd
                        │                                         │
                        └──────── Postgres zeus_sessions ─────────┘
                                          │
                                          ▼
                              D1 zeus_memory（记忆真源）
```

飞书和 CLI 共用 Pi 内核。网页走官方 `agent-loop`。对话都进 `zeus_sessions`。教训只进 `zeus_memory`。禁止第二份 `createAgentSession`、第二份 prompt / d1-memory / proxy-retry。运行时不要读 `/app/agent`。

## 三层为什么拆开

| 层 | 路径 | 谁用 | 为什么单独存在 |
| --- | --- | --- | --- |
| 飞书适配器 | `src/feishu-*.ts` | 只飞书 | 群、话题、@、abort 是飞书的事。内核不该知道 chat_id |
| 内核 | `src/kernel/` | 飞书 + CLI | 工具、记忆、重试、身份闸门只该有一份 |
| Harness 壳 | `dsh/zeus-harness` 和其它 `@local/zeus-*` | 只网页 | 品牌、侧栏、worktree。不要换掉官方循环 |

HMR 只覆盖 `dsh/`。改 `src/kernel` 必须 `npm run build` 或发版，而且只影响飞书和 CLI。网页循环是 npm 里的官方 `agent-loop`，插件热更新换不了它。换掉它，网页就不再是 Harness。

## 启动

`src/bot.ts`：装配置快照 → 优雅关机 → 调度器 → `:8787 /health`（只探活，没有对话 API）→ 飞书长连接。探活口不接对话，是故意的。对话走飞书长连接，不走公网 Webhook。

CLI 模式：`ZEUS_MODE=cli`，entrypoint 闲置，SSH 进去再跑 `zeus`。飞书 bot 在 `tbug_zeus`。CLI 在另一只容器。宿主机没有 `zeus` 命令。

镜像：Node 24，DSH 钉版本。不装 Rust。业务仓启动时 git clone/pull，不 COPY 进镜像。`/app/agent` 只是模板。运行时永远 `~/.zeus/agent`。

副本必须 = 1。长连接是集群模式。两份进程抢同一条飞书连接，群里会重复回。

## 飞书热路径

人在群里说话，要的是原帖下面那条回复，不是另开一条群消息。

收消息 → `parseFeishuInbound`（图、富文本）→ `withFeishuChatGate`（同一 chat 排队，另一条聊天不排）→ 话题解析 `feishu-thread.ts` → 打开 / 绑定会话 → `submit`。

规则来自翻车，不是偏好：

- 同一会话只跑最新一条。再发消息 abort 当前 turn
- 整句「停 / 停止 / 取消 / stop」只停不跑模型
- `AWC_问题` 话题群不用 @。每个话题独立 JSONL、独立 abort 队列
- 过程状态和最终答案都回在原帖下面
- 普通群仍要 @，私聊仍走 `create`
- 未授权用户会收到自己的 `open_id`。白名单是 `agent/allowed-open-ids.json` 和 `FEISHU_ALLOWED_OPEN_IDS` 合并
- `open_id` 按应用隔离，别的飞书应用抄来的 `ou_...` 无效

`feishu-turn.ts`：首包看门狗 8 秒。思考中和等待中是状态气泡，答案是另一类气泡。人要看见「还在跑」，不要把思考当答案钉死。

## 内核 session

`src/kernel/session.ts` 调 Pi `createAgentSession`。飞书和 CLI 共用这一份。网页不走这里。

- `ModelRuntime` 单例，模型目录在 `agentDir/models-store.json`
- 工具白名单故意很小：`read` / `bash` / `edit` / `write` / `grep` / `find` / `ls`，外加 `mcp__*` 和 `sls_query`。和 `kk7041/Havliand_Agent` 同一批名字。工具表做大，人会把管家当成万能壳
- MCP 走 Pi `createMcpExtension`，读 `~/.aicodewith/zeus-agent/mcp.json`。加载失败不能挡住建会话。不要绑阿里云官方 SLS MCP。排障 SLS 是内核工具 `sls_query`，直打美西 GetLogs
- 生产库点查走运营 MCP，只读。写生产走客服后台 JSON + diff
- 中转失败用 `src/kernel/proxy-retry.ts` 无界重试。网页用 DSH `llm-retry`，不要混
- 身份和闸门在 `src/kernel/prompt.ts`。改 `agent/APPEND_SYSTEM.md` 不会进会话

coding-gates、TDD、资金路径审查、合 main ≠ 现网已发，都写在这里。一年最值钱的是这些规则，不是模型名单。

## 记忆为什么离开 git

真源是个人 Cloudflare D1 `zeus_memory`。凭据是个人账号那套，不要用生产 `CLOUDFLARE_*`。产品 Worker 和管家差点共用一把 token。混用会把记忆脚本拒掉，也会把私人入口写进产品 zone。

本地 `~/.zeus/agent/memory/` 只是工作副本：

- `MEMORY.md` 短索引
- `topics/*.md` 正文
- `evolution.md` 近期教训

同步：`src/kernel/d1-memory.ts` spawn `bin/zeus-d1-memory.py`。飞书回合 `begin` / `end`。跨进程 flock 在 `~/.zeus/agent/memory/.d1.lock`。没人在跑且本地不脏才 pull，计数归零才 push。

网页不走这份 wrap。网页记忆段是 DSH `systemPrompt.section`，只放短索引和近期教训。人打开网页，不该把整本 topics 塞进上下文。

对话不进记忆。对话真源是 Postgres `zeus_sessions`（表 `sessions` + `session_events`）。本地 jsonl 是热缓存。十一月发版用空模板盖过一次记忆，就是因为真源还在 git 里。entrypoint 从此跳过 `memory/`。迁到 D1 之后，发版不再擦教训。

## 会话存储

`src/session-store.ts` 把四类对话收进同一份库，免得飞书和网页各说各话。

| 字段 | 含义 |
| --- | --- |
| kind | `feishu` / `cron` / `web` / `harness` |
| backend | 生产 Postgres，不设才退 `index.sqlite` |
| jsonl | 飞书热缓存 `~/.zeus/sessions` |

网页热缓存在 `~/.dsh/sessions/<project-key>/<id>/session.v4.jsonl.zstd`。启动后每 20 秒从 Postgres 增量导入飞书对话到侧栏。人在网页里能看见飞书那场，但不能把网页那场回进飞书。

NUL 会让 Postgres 拒绝整批 jsonb，写入前去掉。缺行号用占位补上，后面的消息留在原来的行上。Harness 里「你的 PG」是 `zeus_sessions`。它不是生产账本。账本是 `claude_code`。

## 卷

配置、记忆、对话、代码不该和镜像绑死。发版换的是 `/app`，不是人的教训。

| 路径 | 放哪 |
| --- | --- |
| `~/.zeus/agent/memory/` | named volume `zeus-memory`。D1 是源 |
| `~/.zeus/sessions/` | named volume `zeus-sessions`。飞书 jsonl 热缓存 |
| `~/.dsh/` | named volume `zeus-dsh`。Harness 热缓存和 profile |
| `~/.aicodewith/zeus-agent/` | skill 卷上的唯一配置存放处 |
| `/workspace` | 工作区。业务仓和会话 worktree |
| `/app` | 镜像里烤死的代码。不要把卷挂到这里 |

要重建镜像才生效：`src/`、`Dockerfile`、entrypoint、`dsh-web.sh`、插件新增的 npm 依赖。

不用发版：`dsh/<插件>/` 源码 overlay、卷上的 `mcp.json` / settings / schedules / 白名单。记忆走 D1。

## 网页壳

`dsh/zeus-harness` 只留品牌、侧栏工作区、飞书导入、会话 worktree、Postgres 归档。不要 `setFactory()`，不要关掉 `agent-loop`。网页循环是官方的。壳只负责「人怎么看见」。

新对话从 `origin/main` 开 git worktree：`<repo>/.agents/worktrees/zeus-<session>`。飞书 / 排障 / 非 git 不建。一场网页对话一份工作树，合回去才算做完。这和 Havliand 的 JSONL fork 不是同一件事。

侧栏拆成独立 bundle，不要塞进 harness：

| 插件 | 做什么 |
| --- | --- |
| `zeus-add-project` | 贴 GitHub URL clone 到总控 |
| `zeus-wip` | 各仓 worktree 相对 origin/main 还没合回去的活 |
| `zeus-changelog` | 扫 `git log` |
| `zeus-diagrams` | `.zeus/diagrams/*.html` 画布 |
| `zeus-channels` | 近 5 分钟渠道健康 |
| `zeus-live-users` | 近 30 秒在打的用户 |
| `zeus-usage` | 生产日汇总 |
| `zeus-ops-pulse` | 运营脉搏 |
| `zeus-devices` | Mac / Mini SSH 卡，没有远程桌面。经 `mac-ssh.tbug.cc` |

git HTTP 用 `x-access-token`，不要 Bearer。不要给管家再做一份客服后台。写生产仍走 JSON + diff。

## 模型

飞书和 CLI 读 `ZEUS_PROVIDER` / `ZEUS_MODEL` / `ZEUS_BASE_URL`。没设时走默认中转。网页用 profile 里 `llm-pi-ai` 的目录。不要在 `zeus-proxy` 上写路由级 `reasoning:`，否则 Flash/Haiku 会 `UNSUPPORTED_REASONING_EFFORT`。思考档位只写在模型自己的 `reasoningEfforts` 里。

## 发版

改完 zeus 自己的仓：commit + push main，再跑 `zeus-release.py deploy`。这条命令会先把当前 mcp.json / settings / schedules / 白名单写到已有卷上再调 Dokploy。不要只在面板上点重新部署，可写层在新进程起来之前就没了。人会看见 bot 丢 mcp、丢白名单，以为被攻击，其实是发版方式错了。

合 main 不等于现网已发。页面上了、cron 没跑、Worker 没发、zeus 没 deploy，是四种不同的「没上」。
