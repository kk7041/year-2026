Mergio 的说明写在自己的文档站。不要和 dashboard 文档混写。

人要查「托管 Agent 怎么订阅」，不该先翻 AICodeWith 的开发者指南。

两套帮助看起来都是「文档」，读者和账本都不一样。

仓：`aicodewith-team/mergio-mintlify`（私有，MDX）。这一年 2 次 commit、0 个 PR。提交很少。产品还在 `mergio-web` 里长，文档只跟需要对外说清的那几句。

它干什么。Mintlify 把 MDX 编成给开发者看的页。源在这个仓，不在 `aicodewith_cms`，也不在 `aicodewith_docs_studio`。

没有 Payload 集合。没有 upsert API。没有 `payload_cms`。

为什么独立。混写一次，中转站的 Key 教程会跑进 Mergio 的 onboarding，Mergio 的订阅会跑进 AICodeWith 的发票页。人会对错产品。点错一篇，就会去错的控制台充值。

文档少，是因为这一年主场在把 Agent 养起来，不是在把帮助中心写厚。说明只跟产品已经认的那几件事：注册要 onboarding，订阅不能重复发额度，断开也要结算。写多了，页上的承诺会跑到账本前面。

模块很薄。MDX 是正文。Mintlify 是编页的工具。导航是 Mergio 自己的路，不是 AICodeWith 文档站那套顶栏和侧栏。

不要让文档站 SSG 来打这个源。不要把 CMS 的 upsert 打到这个仓。

人以为发生了什么，要对上产品。人要改 Mergio 的帮助，来这里。人要改 AICodeWith 的开发者指南，去 CMS 和 `docs.aicodewith.ai`。人把两边当成同一个帮助中心，下一篇就会教错支付。

不要和 dashboard 文档混写。不要接到 Payload。产品密在 `mergio-web`，协议在 `mergio-api`，说明只跟已经认的那几句。

文档少不是欠债。这一年要把 Agent 养起来。帮助中心写厚了，页上的承诺会跑到账本前面。
