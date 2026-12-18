两段不要并成一段。并一次，半截 dump 就会推进现网。rebuild 是读公开包。graft 是接到自己的产品页。预览还没站住，不要改产品仓。

```
线上站点公开下发的 HTML / CSS / JS / 图
        │
        ▼  public-frontend-rebuild
 本地可读、可点的 React 预览
        │
        ▼  graft-rebuilt-ui
 挂到自己的产品页：主区原样、旧 UI 藏起来、只接已有接口
```

这不是克隆私有仓库，也进不了他们服务器。GitHub 和 `.js.map` 往往没有，没有就继续读压缩包。公开安装入口在 `kk7041/frontend-rebuild-skills`，是为了每次还原不必从头发明。

## rebuild 的边界

读浏览器本来就会下的资源。交付必须是 `components/*.tsx`。Chrome DOM dump 只进临时目录当证据。

「原样 / 别自己写」= 保留 hashed class、文案、动效，不是 innerHTML 挂 dump。粘贴进去的网页残骸，点了没反应，人会当成产品不可用。不做登录、真支付、真生成，除非用户点名。

常见截断不是「完全没包」，是两层：故意只下有名字的页面 chunk；无 source map。完整对照表在 runtime。Next / Vite / Modern.js / Cloudflare 的包图写在 skill 里。

## graft 为什么后做

主区原样、旧 UI 藏起来、只接已有接口。预览能点、能走通已有接口，才算接到产品上。rebuild 过程中改产品仓，会把半截 dump 推进现网。人走进来的那一屏就认不出来。

人以为没有 source map 就做不了。浏览器本来就会下那些包，继续读。人以为「原样」是像素截图。要的是 hashed class、文案、动效还在，并且能点。
