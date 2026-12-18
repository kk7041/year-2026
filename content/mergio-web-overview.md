六月把主场交给这个仓。要的不是再做一套定价页，是托管一个能干活的 Agent。人注册完必须走 onboarding。订阅入账不能重复发额度。流式计费断开时也要结算。人以为充上了，账本就要认。

仓：`aicodewith-team/mergio-web`（私有）。这一年 300 次 commit、134 个 PR。dashboard 之外 2026 年第二密的仓。五月开始有落地、账单、错误页。六月 143 次 commit，AICodeWith 控制台让路。

它干什么。注册、onboarding、订阅、聊天、技能上传、容器技能运行时、Hermes Agent UI、思考过程进推理面板。人进来不是为了买 Key，是为了把一个 Agent 养在线上。技能市场、空状态、骨架屏，都是这条路上的空和满。

为什么不能跟 AICodeWith 混。两条产品线不要混部署、混域名、混租户。staging `dokploy.mergio.dev` 不是洛杉矶生产。在 Mergio 上改限额，现网中转站看不见。公开仓 `NousResearch/hermes-agent` 是运行时上游，不是主站产品。

钱必须幂等。订阅积分走 `invoice.paid`。webhook 打两次，额度只能加一次。账单 UI 和额度查找对不上的那几次，都是同一件事：人看见成功，账本还没认，或者认了两次。
