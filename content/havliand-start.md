两种用法：交互式终端 UI，或一次性 print 模式。人要盯着改，用 TUI。人要脚本里跑完就走，用 print。不要打开浏览器，也不要 @ 机器人。

内置工具故意很小：`read` / `write` / `edit` / `bash` / `grep` / `find` / `ls`。和后来 zeus 内核白名单同一批名字。工具表做大，人会把编码 agent 当成万能壳。扩展走 packages 和 TypeScript extension，不把内置表撑开。

会话是持久 JSONL：resume、fork、clone、树导航。长对话自动或手动 compact。模型在跑时可以排队转向和追问。一场对话一份文件。fork 是文件级分叉，不是 git worktree。人要的是「把这场对话另开一条」，不是「给这场对话另开一份仓库」。

公开产品名是 `havliand_agent`。仓库仍是 `kk7041/Havliand_Agent`。人搜产品名，进的是发行版。人搜仓名，进的是针。不要把飞书适配器写回这个仓。后来的飞书管家在 `aicodewith-zeus`。Telegram 前身在 `zeus_crypto`。

人打开这个仓，以为能 @ 机器人、能开网页。这里没有那两张面。人 fork 一场对话，以为得到一份新仓库。得到的是另一份 JSONL。人把工具表做大，以为管家更强。其实手变得不可预期。

学到的：终端够用的时候，不要先做群。工具少，手才可预期。会话是文件，不是仓库。
