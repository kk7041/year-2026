先 rebuild，再 graft。不要在 rebuild 过程中改自己的产品仓。预览还没站住就接接口，会把半截 dump 推进现网。

把线上 URL 丢给 agent，说「扒下来 / 还原前端 / 本地跑这个站」走 rebuild。指着本地预览说「接到我们的页面 / 移植 UI」走 graft。两句话不要并成一句。

安装入口是公开的：`npx skills add kk7041/frontend-rebuild-skills --all`。这不是克隆私有仓库，也进不了别人服务器。GitHub 和 source map 往往没有，没有就继续读压缩包。

常见截断不是「完全没包」，是两层：故意只下有名字的页面 chunk；无 source map。完整对照表在运行时模块表里。Next / Vite / Modern.js / Cloudflare 的包图写在 skill 的对照页。

交付必须是 React 组件。Chrome dump 的 innerHTML 不是预览。用户说「原样」= 保留 hashed class、文案、动效。不做登录、真支付、真生成，除非用户点名。

人以为粘贴 innerHTML 就是还原。点了没反应，会当成产品不可用。人以为 rebuild 过程中就能改自己的产品仓。预览还没站住就接接口，会把半截 dump 推进现网。

学到的：公开页还原，是为了人走进来的那一屏还能认。交付必须是组件。没有源码、没有 source map 时，继续读浏览器本来就会下的包。
