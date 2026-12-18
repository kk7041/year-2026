这张表不是名片。它记下这个仓为什么长成这样。

飞书要有长连接。网页要有官方循环。记忆不能再躺 git 里。对话不能进记忆。模型不能按消息换渠道。Mac 不能再走已经挂掉的局域网。所以入口、内核、路由、真源被拆开。

| | |
| --- | --- |
| 仓 | `kk7041/aicodewith-zeus` |
| 语言 | TypeScript / JavaScript |
| 飞书入口 | `src/feishu-receive.ts` · 长连接 · `tbug_zeus` |
| 飞书回合 | `LatestTurnQueue` · 状态/答案气泡 · PR / 需要你看卡片 |
| 飞书 / CLI 运行时 | `@earendil-works/pi-coding-agent` · `src/kernel/session.ts` |
| 网页运行时 | DeepSeek Harness `agent-loop` · `harness.tbug.cc` |
| 网页入口 | `dsh/dsh-web-proxy.js` · 首页 401 才补 token |
| 模型路由 | `src/kernel/model-route.ts` · `zeus-proxy` · 聊框只盖 model id |
| 中转重试 | 飞书/CLI `proxy-retry` 不封顶；网页 `llm-retry` 默认 5 次 |
| MCP | 四个 server 默认 deferred · 网页不读这份 mcp.json |
| 工具白名单 | `read` / `bash` / `edit` / `write` / `grep` / `find` / `ls` + `tool_search` + MCP + `sls_query` |
| 记忆 | Cloudflare D1 `zeus_memory` · 索引 / topics / evolution |
| 对话 | Postgres `zeus_sessions` · kind `feishu\|cron\|web\|harness` |
| 发版 | `zeus-release.py` 先 snapshot 再 Dokploy · 不拷 memory |
| Mac | `mac-ssh.tbug.cc` |
| 2026 commit | 293 |
| 2026 PR | 56 |

前身：`kk7041/zeus_crypto`（Telegram bot）、`kk7041/Havliand_Agent`。内核可以共用。Telegram 适配器和飞书适配器不要写在一起。Havliand 停在 CLI。

记忆不进 git。对话不进 D1。Harness 里「你的 PG」是 `zeus_sessions`，不是生产账本。架构、转发、网页壳、对话处理、进化文档、运行时各有一页，不要只看这张表。
