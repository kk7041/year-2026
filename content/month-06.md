这个月主仓换成 `mergio-web`。143 次 commit。AICodeWith 控制台让路。

Mergio 要的是：注册完必须走 onboarding，付费订阅入账不能重复发额度，流式计费要在断开时结算。技能上传、容器技能运行时、Hermes Agent UI、思考过程进推理面板、聊天 Markdown，都是为了「托管一个能干活的 Agent」，不是再做一套定价页。

订阅积分走 `invoice.paid`。webhook 要幂等。账单 UI 和额度查找对不上的那几次，都是同一件事：人以为充上了，账本还没认。

dashboard 这个月变少。生图历史可删。奖励页要能看见被邀请人充值到没到。网关几乎没动。

公开仓 `NousResearch/hermes-agent` 有过一笔容器技能 API，是 Mergio 运行时的上游，不是 AICodeWith 主产品。
