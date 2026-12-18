会记教训的管家。不是聊天机器人。

飞书里要 @ 才说话。终端里是 `zeus`。网页是同一只容器里的 Harness，打开 `harness.tbug.cc`。网页那场不能回进飞书。模型走同一条 `ZEUS_*` 路由。网页能打开，是因为首页 401 时代理补 launch token。

仓：`kk7041/aicodewith-zeus`（私有）。2026-10-13 建仓。个人仓里提交最多的一个：293 次 commit，56 个 PR。

排障、改仓、记长期记忆、把下一场能执行的规则写下来。人丢一个 request id，要三分钟找到那一枪。人说改这一仓，要先失败测试再动手。人问「上次为什么炸」，要读短索引，不要把整本 topics 塞进上下文。

飞书和 CLI 走 Pi 内核。网页对话走官方 agent-loop。记忆在 D1 `zeus_memory`。对话在 Postgres `zeus_sessions`。一年最值钱的不是模型名单，是哪些坑写成了规则。

![zeus 三种入口两套循环](figures/zeus-arch.svg)

| 页 | 写什么 |
| --- | --- |
| 架构 | 三种入口、Pi 内核、MCP deferred |
| 转发 / 自动路由 | `model-route`、免 token 代理、两套重试 |
| 网页壳 | 两栏插件、worktree GC、飞书只进不出 |
| 对话处理 | receive、latest-wins、气泡、卡片、`zeus_sessions` |
| 进化文档 | 索引、topics、evolution、D1 锁 |
| 运行时 | 两套日程、发版 snapshot、探活 |

七月先有 `kk7041/Havliand_Agent`，那是终端发行版。八月 `kk7041/zeus_crypto` 把同一套内核接到 Telegram。十月通道换成飞书，记忆还在 git 里。适配器不该和内核绑死。公开仓也不能再带记忆明文。所以 orphan 重写，飞书换掉 Telegram，VPS 镜像不再为了编网关装 Rust。

三种入口不是三台机器。飞书 bot 在 `tbug_zeus`。网页和飞书共一只容器。CLI 在另一只 `agnet` 容器。宿主机没有 `zeus` 命令。把两个容器当成一个，会在 CLI 里等飞书消息，或在 bot 里跑交互命令。

人在群里 @ 它，要的是原帖下面那条回复，不是另开一条群消息。回不回得去飞书，是产品口径，不是部署巧合。合 main 不等于现网已发。动余额、并发、Key 之前必须有人点头。

人以为自动路由会按这句话选渠道。不会。人以为聊框换模型等于换中转站。只换 id。人以为任意链接都会变成飞书卡片。只有 PR、待办和预览站。

记忆只读短索引。十一月发版用空模板盖过一次记忆，就是因为真源还在 git 里。迁到 D1 之后，发版不再擦教训。对话不进记忆。对话进 `zeus_sessions`。把聊天当流水，账本会对不上。Harness 里「你的 PG」是对话库，不是生产账本。

Mac 经隧道 `mac-ssh.tbug.cc`。合盖会睡。连不上，经常不是钥匙坏了，是笔记本盖上了。

人少等的是「上次那个坑」不必再讲一遍。账本少错的是把聊天当流水、把合 main 当现网。页面上了、cron 没跑、Worker 没发、zeus 没 deploy，是四种不同的「没上」。
