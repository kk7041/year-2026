# Havliand_Agent 技术栈

`kk7041/Havliand_Agent` 专注于本地终端场景：开发者直接坐在项目目录前改代码，不需要群聊、不需要网页控制台，也不需要外部记忆库。会话以本地文件保存，操作边界收束在七个基础工具内。

| 维度 | 说明 |
| --- | --- |
| 代码仓库 | `kk7041/Havliand_Agent` |
| 公开产品名 | `havliand_agent` |
| 开发语言 | TypeScript |
| 产品形态 | 终端 CLI / 交互式 TUI |
| 内置工具 | `read` / `write` / `edit` / `bash` / `grep` / `find` / `ls` |
| 会话机制 | 持久 JSONL 文件（支持 `resume` / `fork` / `clone`） |
| 2026 年提交 | 47 次 commit |
| 2026 年合并 | 16 个 PR |

> 入口边界说明：飞书管家位于 `kk7041/aicodewith-zeus`，Telegram 前身位于 `kk7041/zeus_crypto`；`Havliand_Agent` 始终保持纯终端形态，不接入这两类入口。
