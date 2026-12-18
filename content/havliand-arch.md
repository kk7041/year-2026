## 定位

havliand_agent 是「终端里的编码 agent」发行版。后来的 zeus 把同一套 Pi 内核接到飞书和 Harness；Havliand 自己停在 CLI / 本地会话这一层。

## 能做什么

- 交互式 TUI 或 print 模式
- `@file` 把文件和图片挂到提示词
- JSONL 会话：resume / fork / clone / 树
- 自动或手动 compact
- 转向队列：模型在跑时还能塞 follow-up
- 多供应商、思考级别、token / cache / 费用
- 导出 HTML 或 JSONL
- 读项目里的 `AGENTS.md` / `CLAUDE.md`
- skill、prompt 模板、主题、包、TypeScript 扩展

## 工具层

默认七件套，和 zeus 内核白名单同一批名字。扩展走 packages 和 TypeScript extension，不把工具表做大。

## 会话

一场对话一份 JSONL。fork / clone 是文件级分叉，不是 git worktree。这和后来 zeus Harness 每场对话一个 git worktree 不是同一件事。

## 和 zeus 的关系

七月先有 Havliand。十月 zeus 独立建仓，把 Pi 内核接到飞书长连接、D1 记忆、Postgres 会话、Dokploy 发版。Havliand 仍是终端发行版，不要把飞书适配器写回这个仓。
