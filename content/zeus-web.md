网页是同一只飞书容器里的壳。对话仍是官方 `agent-loop`。插件只留品牌、侧栏、导入、worktree。不要换掉循环。

![网页壳：两栏 tab，插件不进 harness](figures/zeus-web.svg)

## 两栏

工作区 tab：飞书bot、dashboard、逆向。面板是渠道、正在使用、每日用量、设备。项目 tab：仓卡片，点进才出对话列。面板是添加项目、进行中、改动日志、架构计划。切「项目」不要打开添加项目，否则对话列被盖掉。总控根不注册。点文件夹只展开。新建必须带文件夹 id。

`dsh/zeus-harness` 只套 ZEUS。不 `setFactory()`。不关 `agent-loop`。HMR 只覆盖 `dsh/`。网页循环在 npm 里，热更新换不了它。改 `src/kernel` 必须发版，而且只影响飞书和 CLI。人改完内核刷新网页看不见，不是热更新坏了。

## 工作区插件

独立 bundle，不要塞进 harness。不要给管家再做一份客服后台。

### `dsh/zeus-channels`

渠道监控。只读生产网关近 5 分钟健康环、负载柱、已开渠道表。停用渠道采集层就丢掉。厂商 tab 读 `provider_slug`，不是 `channel_group`。不能开关渠道，不能改折扣。

### `dsh/zeus-live-users`

正在使用。近 30 秒在打网关的用户。不是 Redis 并发槽。近 30 秒有请求就算正在使用。

### `dsh/zeus-usage`

每日用量。按用户看请求、Token、实付。默认昨天归档日。当天不是归档表，不要 15 秒狂刷全站。

### `dsh/zeus-devices`

设备。两张卡 Mac / Mac Mini。点进去是 SSH 控制台，不是远程桌面。Mac 经 `mac-ssh.tbug.cc`。Mini 必经 Mac。合盖会睡。连不上，经常不是钥匙坏了，是笔记本盖上了。

`zeus-ops-pulse` 现网不加载。不要当侧栏写。

## 项目插件

### `dsh/zeus-add-project`

client-only 卡片。host `apply()` 必须空。禁止从这里 import harness：sibling import 会让整份 host 不激活，页面还能画，GET/POST 全 404。HTTP 和 chat 工具 `add_project` 挂在 harness。同一 path 的 GET 和 POST 必须一次 `register`，handler 里看 method。分开注册会整段回滚，GET 也一起没了。

### `dsh/zeus-wip`

进行中。扫会话 worktree 相对 `origin/main` 还没合回去的活。改动日志看的是主检出提交史，看不见会话树。

### `dsh/zeus-changelog`

改动日志。只扫已登记仓的 `git log`。不读飞书。不要塞进 harness。

### `dsh/zeus-diagrams`

架构 / 计划。画布在会话 worktree 的 `.zeus/diagrams/<slug>.html`。不要写回主检出。点卡片全屏放大。不要只在聊天里贴 Mermaid。

## worktree

新对话从 `origin/main` 开 git worktree，不抄本地落后的 HEAD。飞书、排障、非 git 不建。一场网页对话一份工作树。合回去才算做完。这和 `kk7041/Havliand_Agent` 的 JSONL fork 不是同一件事。

overlay 只同步主仓 `dsh/` 到运行目录。会话 worktree 即使 mtime 更新也不当源。

孤儿 GC：列表消失或已归档，启动时拆掉工作树并删分支。闲置 GC：默认 3 天且干净且已合进 `origin/main` 才拆工作树，不删分支。列不出活会话就整轮停手。

## 飞书只进不出

启动后从 Postgres `kind=feishu` 增量导入到侧栏。cwd 钉在飞书镜像目录。网页回合写入 `kind=harness`。能看见飞书那场，不能把网页那场写回去。回不回得去飞书，是产品口径。
