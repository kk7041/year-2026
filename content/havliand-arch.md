# Havliand_Agent 架构与演进

`havliand_agent`（仓库：`kk7041/Havliand_Agent`）是定位为「终端里的本地编码智能体」的发行版。它与后续的多通道系统共享 Pi 内核，但自身严格停留在 CLI 与本地会话这一层。

## 核心能力与扩展机制

开发者在终端中直接面向项目目录工作，系统提供以下能力：

- **双模式运行**：交互式 TUI 与脚本化 `print` 模式，支持通过 `@file` 将文件和图片挂载到提示词中。
- **会话持久化**：基于 JSONL 的 `resume` / `fork` / `clone` 与树导航，支持自动或手动 `compact`，以及运行中的转向队列（follow-up）。
- **工程集成**：支持多供应商切换、思考级别调节、用量与费用统计、导出 HTML 或 JSONL，并自动读取项目内的 `AGENTS.md` / `CLAUDE.md`。
- **扩展体系**：支持 skill、prompt 模板、主题、packages 以及 TypeScript 扩展。

## 七件套工具边界

默认仅内置七个基础工具：`read`、`write`、`edit`、`bash`、`grep`、`find`、`ls`（与后续 `aicodewith-zeus` 的内核白名单一致）。

编码智能体的「手」必须可预期。一旦把工具表无限制做大，使用者很容易把「修改当前仓库」泛化为「什么都让它干」。因此，所有额外能力都通过外部 `packages` 和 TypeScript 扩展加载，保持核心工具集的克制。

## 文件级会话 vs. Git Worktree

在 `Havliand_Agent` 中，一场对话对应一份 JSONL 文件：

- `resume` 是接着原文件继续写；
- `fork` / `clone` 是文件级分叉，目的是把对话另开一条分支，而不是给代码另开一份仓库。

这与后来 `aicodewith-zeus` Harness 中「每场对话分配一个隔离 `git worktree`」的设计不同：网页端远程改仓需要隔离工作树并在完成后合并回去；而在终端模式下，开发者本来就已经坐在当前项目目录里，无需多此一举。

## 三仓分立的演进路线

2026 年内核在不同入口的演进分为三个独立仓库：

1. **7 月 — `kk7041/Havliand_Agent`**：确立终端 CLI / TUI 发行版。
2. **8 月 — `kk7041/zeus_crypto`**：将内核接入 Telegram 机器人。
3. **10 月 — `kk7041/aicodewith-zeus`**：独立建仓，接入飞书长连接、D1 记忆、Postgres 会话以及 Dokploy 发版。

三份仓库对应三张交互面：**内核可以共用，入口不能共用**。如果强行将三者合并，终端发行版就会被迫背上群聊、网页、持久化记忆和发版逻辑，CLI 将不再纯粹。
