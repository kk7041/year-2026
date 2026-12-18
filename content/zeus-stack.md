这张表不是名片。它记下这个仓为什么长成这样。

飞书要有长连接。网页要有官方循环。记忆不能再躺 git 里。对话不能进记忆。Mac 不能再走已经挂掉的局域网。所以入口、内核、真源被拆开。

| | |
| --- | --- |
| 仓 | `kk7041/aicodewith-zeus` |
| 语言 | TypeScript / JavaScript |
| 飞书入口 | `src/feishu-receive.ts` · 长连接 · `tbug_zeus` |
| 飞书回合 | `LatestTurnQueue` · 状态/答案气泡 · 原帖回复 |
| 飞书 / CLI 运行时 | `@earendil-works/pi-coding-agent` · `src/kernel/session.ts` |
| 网页运行时 | DeepSeek Harness `agent-loop` · `harness.tbug.cc` |
| 工具白名单 | `read` / `bash` / `edit` / `write` / `grep` / `find` / `ls` + MCP + `sls_query` |
| 记忆 | Cloudflare D1 `zeus_memory` · 索引 / topics / evolution |
| 对话 | Postgres `zeus_sessions` · kind `feishu\|cron\|web\|harness` |
| Mac | `mac-ssh.tbug.cc` |
| 2026 commit | 293 |
| 2026 PR | 56 |

前身：`kk7041/zeus_crypto`（Telegram bot）、`kk7041/Havliand_Agent`。内核可以共用。Telegram 适配器和飞书适配器不要写在一起。Havliand 停在 CLI。

记忆不进 git。对话不进 D1。Harness 里「你的 PG」是 `zeus_sessions`，不是生产账本。架构、对话处理、进化文档各有一页，不要只看这张表。
