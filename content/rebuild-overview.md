没有源码仓库、没有 source map 时，公开页仍然要能还原。

读浏览器本来就会下的 HTML/CSS/JS，重建可读 React 组件。人说「原样」，要的是能点的组件，不是粘贴进去的网页残骸。

仓：[`kk7041/frontend-rebuild-skills`](https://github.com/kk7041/frontend-rebuild-skills)（公开）。2026-09-17 建仓。这一年 2 次 commit、0 个 PR。别人直接 `npx skills add kk7041/frontend-rebuild-skills --all`。

它干什么。

两段，不要并成一段。rebuild 把线上公开资源变成本地可读、可点的 React 预览。graft 再挂到自己的产品页：主区原样、旧 UI 藏起来、只接已有接口。用户说「原样」= 保留 hashed class、文案、动效，不是 innerHTML 挂 dump。

为什么要公开仓。

AICodeWith 的落地页、定价、检测页，经常要从别的站还原。没有这份 skill，每次现场发明颜色，公开页会对不上。这不是克隆私有仓库，也进不了别人服务器。GitHub 和 source map 往往没有，没有就继续读压缩包。

写进 dashboard 仓，发版会把说明书和过钱的站捆在一起。写进记忆仓，还原步骤会跟着密钥走。公开安装入口，是为了每次还原不必从头发明。

模块是什么意思。

rebuild 是读公开下发的包，交付 `components/*.tsx`。graft 是接到自己的产品页，只接已有接口。Chrome DOM dump 只进临时目录当证据。不做登录、真支付、真生成，除非用户点名。常见截断不是「完全没包」，是两层：故意只下有名字的页面 chunk；无 source map。

人以为发生了什么。

人以为粘贴 innerHTML 就是还原。点了没反应，会当成产品不可用。人以为 rebuild 过程中就能改自己的产品仓。预览还没站住就接接口，会把半截 dump 推进现网。人以为没有 source map 就做不了。浏览器本来就会下那些包，继续读。人以为「原样」是像素截图。要的是 hashed class、文案、动效还在，并且能点。

感性逻辑。公开页还原，是为了人走进来的那一屏还能认。交付必须是组件。粘贴进去的网页残骸，点了没反应，人会当成产品不可用。
