# 快速开始

这一页说明如何正确使用和维护 `aicodewith-team/aicodewith-datudou-skill`，以及它在整个 Agent 体系里的准确位置。

## 1. 接入方式与适用范围

`aicodewith-datudou-skill` 是 TypeScript 编写的私有 Agent 技能集（2026 年 3 次 commit、1 个 PR），直接装入 Agent 的技能目录即可生效。它不面向终端用户开放，也不是独立站。

目前仓内落地的首个技能是**工具集成 SEO 引流页**：它规范了 Agent 如何把工具能力接入公开 SEO 页面，同时严格隔离内部接口与操作步骤，确保生成出的页面既能被搜索收录，又不会外泄内部逻辑。

## 2. 维护时必须守住的四条边界

- **不越界做成业务系统**：不要把本仓扩写成用户控制台、MCP Worker 或运营 CRM。
- **不与 Agent Chat 相关命名混淆**：
  - 现网 Agent Chat Worker 是连字符仓库 `aicodewith-agent`；
  - 早期停用的旧 Python 仓库是下划线 `aicodewith_agent`；
  - 阿里云美西的会话日志库也叫 `aicodewith_agent`；
  - 本仓只是大土豆的技能说明书，别找错代码库。
- **不与浩用 skill 混装**：`haoyong-skill` 是 Python，本仓是 TypeScript，面向不同的外部系统。保持分仓，才能避免 Agent 跨任务拿错说明书。
- **不存密钥、不靠猜接口**：仓库里绝不写入真实密钥或 Token；接口调用规则必须写明，避免 Agent 临场猜测并向错误环境发送真实数据。

## 3. 一条长期经验

技能说明书最忌讳每周改口径。口径频繁漂移会让 Agent 拿着旧步骤去调新接口，先让流程稳定，再谈复用与扩展。
