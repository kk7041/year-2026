## 两段，不要并成一段

```
线上站点公开下发的 HTML / CSS / JS / 图
        │
        ▼  public-frontend-rebuild
 本地可读、可点的 React 预览
        │
        ▼  graft-rebuilt-ui
 挂到自己的产品页：主区原样、旧 UI 藏起来、只接已有接口
```

这不是克隆私有仓库，也进不了他们服务器。GitHub 和 `.js.map` 往往没有，没有就继续读压缩包。

## rebuild 的边界

- 读浏览器本来就会下的资源
- 交付必须是 `components/*.tsx`
- Chrome DOM dump 只进 `/tmp` 当证据
- 「原样 / 别自己写」= 保留 hashed class / 文案 / 动效，不是 `innerHTML` 挂 dump
- 不做登录、真支付、真生成，除非用户点名

## 常见截断

不是「完全没包」，是两层：故意只下有名字的页面 chunk；无 source map。完整对照表在 runtime `l.u`。

Next / Vite / Modern.js / Cloudflare 的包图写在 skill 的 `references/bundle-map.md`。
