先 rebuild，再 graft。不要在 rebuild 过程中改自己的产品仓。预览还没站住就接接口，会把半截 dump 推进现网。

把线上 URL 丢给 agent，说「扒下来 / 还原前端 / 本地跑这个站」走 rebuild。指着本地预览说「接到我们的页面 / 移植 UI」走 graft。两句话不要并成一句。

常见截断不是「完全没包」，是两层：故意只下有名字的页面 chunk；无 source map。完整对照表在运行时模块表里。Next / Vite / Modern.js / Cloudflare 的包图写在 skill 的对照页。

学到的：交付必须是 React 组件。Chrome dump 的 innerHTML 不是预览。公开页还原，是为了人走进来的那一屏还能认。
