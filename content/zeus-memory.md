记忆不是聊天记录。进化文档不是日记。

会话开始只带短索引和近期教训末尾。正文在 `topics/`。可执行规则追加 `evolution.md` 一条。对话进 `zeus_sessions`，不进 D1。发版不拷记忆目录。

![记忆是索引，教训是规则](figures/zeus-memory.svg)

## 三份文件

### `MEMORY.md`

短索引。一张「何时读 / 文件」表。指向 `topics/*.md` 和 `evolution.md`。上限大约 8KB / 80 行。超了会被收成索引，原文进 `topics/legacy-memory.md`，不会丢。不要把正文写回索引。下一轮 compact 会再裁一次。

### `topics/*.md`

正文。用户身份、环境、仓列表、鉴权、Agent、计费、运营、公开页、偏好、拍板、未完成项，各一份。任务命中索引某一行，再 read 对应那一份。不要整本 read MEMORY、evolution 或 topics。排障和密钥只读命中的那份。写记忆改 topic，索引只改那一行。

### `evolution.md`

近期可执行教训。一条规则，写清触发词和最小动作。磁盘上限大约 24KB。超长裁到 `topics/evolution-archive.md`。会话提示只带末尾大约 6KB，不是全文。更早的账要查再 read archive。

仓内 `agent/memory/` 是空模板。运行时不要推进 git。

## 代码合同

### `src/kernel/memory-context.ts`

短索引、evolution 裁尾、提示整段上限大约 16KB，都写在这里。`normalizeMemoryDir` 在 begin 之前 compact：索引过长就归档，evolution 过长就裁尾。`buildMemoryPromptSection` 拼出系统提示的 memory 段。超长时丢掉 evolution 尾，只留索引。

网页记忆段挂在 harness 插件上，只放短索引和近期教训。不换 agent-loop，不 wrap `withZeusMemory`。回合进行中不改 MEMORY / evolution。人打开网页，不该把整本 topics 塞进上下文。

### `src/kernel/d1-memory.ts`

真源是个人 Cloudflare D1 `zeus_memory`。凭据是个人账号那套，不要用生产那把。产品 Worker 和管家差点共用一把钥匙。混用会把记忆脚本拒掉，也会把私人入口写进产品 zone。

`withZeusMemory` 包住飞书 / CLI 的 `session.prompt`。跨进程 flock 计数。没人在跑且本地不脏才 pull，最后一轮才 push。begin 没成功就不要 end。end 会把锁计数减一；这次 begin 没加上的话，减的是别的回合，下一句 begin 会以为没人在写，`pull --force` 盖掉还没推的修改。超过 30 分钟且进程还活着，是长回合，不要当成崩溃清掉。D1 挂了只打日志，不挡飞书回复。不要自己跑 D1 命令。

本地 `~/.zeus/agent/memory/` 只是工作副本。entrypoint 跳过记忆目录。snapshot 拒绝拷 memory。十一月那次发版擦教训，就是因为真源还在 git 里。迁到 D1 之后，发版不再擦教训。

## 对话不进这里

对话真源是 Postgres `zeus_sessions`。本地 jsonl 是热缓存。飞书字段镜像是目录，不是 markdown，也不是记忆。别把对话写进 D1，别写进记忆卷，别另起对话库塞进记忆目录。

人以为 MEMORY.md 是一本可以整本读的笔记。它是目录。人以为 evolution 可以写成感受。它必须是下一场能执行的规则。人以为聊天记录就是记忆。聊天是流水，教训是规则。把流水写进 D1，账本会对不上。
