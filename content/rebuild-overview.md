公开页可以从压缩包重建。没有源码仓库、没有 source map 时，读浏览器本来就会下的 HTML/CSS/JS，重建可读 React 组件。

仓：[`kk7041/frontend-rebuild-skills`](https://github.com/kk7041/frontend-rebuild-skills)（公开）。2026-09-17 建仓。这一年 2 次 commit、0 个 PR。别人直接 `npx skills add kk7041/frontend-rebuild-skills --all`。

它干什么。两段，不要并成一段。rebuild 把线上公开资源变成本地可读、可点的 React 预览。graft 再挂到自己的产品页：主区原样、旧 UI 藏起来、只接已有接口。用户说「原样」= 保留 hashed class、文案、动效，不是 innerHTML 挂 dump。

为什么要公开仓。AICodeWith 的落地页、定价、检测页，经常要从别的站还原。没有这份 skill，每次现场发明颜色，公开页会对不上。这不是克隆私有仓库，也进不了别人服务器。GitHub 和 source map 往往没有，没有就继续读压缩包。

不做登录、真支付、真生成，除非用户点名。Chrome DOM dump 只进临时目录当证据。交付必须是组件。
