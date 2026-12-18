两种用法：交互式终端 UI，或一次性 print 模式。人要盯着改，用 TUI。人要脚本里跑完就走，用 print。

内置工具故意很小：`read` / `write` / `edit` / `bash` / `grep` / `find` / `ls`。和后来 zeus 内核白名单同一批名字。工具表做大，人会把编码 agent 当成万能壳。扩展走 packages 和 TypeScript extension。

会话是持久 JSONL：resume、fork、clone、树导航。长对话自动或手动 compact。模型在跑时可以排队转向和追问。一场对话一份文件。fork 是文件级分叉，不是 git worktree。

公开产品名是 `havliand_agent`。仓库仍是 `kk7041/Havliand_Agent`。不要把飞书适配器写回这个仓。
