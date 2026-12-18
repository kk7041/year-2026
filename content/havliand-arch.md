havliand_agent 是「终端里的编码 agent」发行版。后来的 zeus 把同一套 Pi 内核接到飞书和 Harness。Havliand 自己停在 CLI / 本地会话这一层。

人坐在终端前面。要读文件、改文件、跑命令、把一场长对话接下去。不要打开浏览器，也不要 @ 机器人。

交互式 TUI 或 print 模式。`@file` 把文件和图片挂到提示词。JSONL 会话能 resume / fork / clone / 树。自动或手动 compact。转向队列：模型在跑时还能塞 follow-up。

多供应商、思考级别、用量和费用。导出 HTML 或 JSONL。读项目里的 `AGENTS.md` / `CLAUDE.md`。skill、prompt 模板、主题、包、TypeScript 扩展。

默认七件套：`read` / `write` / `edit` / `bash` / `grep` / `find` / `ls`。和后来 zeus 内核白名单同一批名字。

编码 agent 的手要可预期。工具表做大，人会把「改这一仓」变成「什么都干」。扩展走 packages 和 TypeScript extension，不把内置表撑开。人少等的是「它到底会动哪几个文件」。账本这边还没有过钱，错的是仓库，不是余额。

一场对话一份 JSONL。resume 是接着写。fork / clone 是文件级分叉，不是 git worktree。人要的是「把这场对话另开一条」，不是「给这场对话另开一份仓库」。

这和后来 zeus Harness 每场对话一个 git worktree 不是同一件事。网页改仓要隔离工作树，合回去才算做完。终端改仓，人已经坐在那个目录里。

长对话会 compact。不 compact，上下文会被旧轮次撑满，费用按「每轮都是新对话」往上走。模型在跑时还能排队转向，是因为人不会等一轮结束才改口。

七月先有 `kk7041/Havliand_Agent`。八月 `kk7041/zeus_crypto` 把内核接到 Telegram。十月 `kk7041/aicodewith-zeus` 独立建仓，通道换成飞书长连接、D1 记忆、Postgres 会话、Dokploy 发版。

Havliand 仍是终端发行版。公开产品名 `havliand_agent`。不要把飞书适配器写回这个仓。内核可以共用。入口不能共用。

人以为把三个仓并回去会少维护。并回去之后，终端发行版会背上群、网页、记忆、发版。CLI 不再是 CLI。三份仓，三张面。不要合并。
