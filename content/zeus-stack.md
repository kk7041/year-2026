这张表不是名片。它记下这个仓为什么长成这样。

飞书要有长连接。网页要有官方循环。记忆不能再躺 git 里。对话不能进记忆。Mac 不能再走已经挂掉的局域网。所以入口、内核、真源被拆开。

| | |
| --- | --- |
| 仓 | `kk7041/aicodewith-zeus` |
| 语言 | TypeScript / JavaScript |
| 飞书 / CLI 运行时 | `@earendil-works/pi-coding-agent` |
| 网页运行时 | DeepSeek Harness `agent-loop` |
| 记忆 | Cloudflare D1 `zeus_memory` |
| 对话 | Postgres `zeus_sessions` |
| 飞书项目 | `tbug_zeus` |
| 网页 | `harness.tbug.cc` |
| Mac | `mac-ssh.tbug.cc` |
| 2026 commit | 293 |
| 2026 PR | 56 |

前身：`kk7041/zeus_crypto`（Telegram bot）、`kk7041/Havliand_Agent`。内核可以共用。Telegram 适配器和飞书适配器不要写在一起。Havliand 停在 CLI。

记忆不进 git。对话不进 D1。Harness 里「你的 PG」是 `zeus_sessions`，不是生产账本。
