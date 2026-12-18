UI 规则不是审美偏好，是翻车记下来的。改控制台先对这一页。

## 字和颜色

永不 100% 纯黑字。正文 `#27272a` / `--dash-fg`。不要 `#000`、`#111827`、`#14151a`、`text-black`。深黑在白底上会「糊成一块」，侧栏和正文会抢。

侧栏字号钉死 12px / 32px 行高：导航、账号名、更多、快速开始。不要放大到 14px。侧栏是路标，不是文章。

公开页还原交付 React 组件。用户说「原样 / 别自己写」= 保留 hashed class、文案、动效。不要拿 Chrome dump 的 `innerHTML` 当预览。

## 弹窗

充值、开票、返现、确认都走 `DialogShell`。portal 根必须是铺满视口、关掉 `container-type` 的 `.billing-portal`。带 containment 的 `.billing-scope` 会把 `position:fixed` 钉在页面底那个 0 高盒子上，弹窗只露上半截。页面上的 `.billing-scope` 仍要 containment，给充值页 `@container` 用。

## 按钮，不要蓝字

「还没有 Key？去获取」是实心按钮，不要链接。删掉「这次调用按所选模型 / 超过 10 分钟 / 画在隔离的预览框」三行说明。人要的是下一步，不是免责声明。

官方画廊跟在这个按钮下面，不跟在热力图下面。厂商 Tab + 每行最多 4 张。过往轮次可以另块，当前轮不要按厂商整段往下堆。

## 顶栏工具

工具触发是 button 点开菜单，不再跳 `/integrations`。下拉两列：

- 左：能力市场（Skill / MCP）
- 右：六个集成分类

不要用 divider 堆成一列。下拉用不透明白卡片，顶栏 blur 保留。页脚指南文案不要顺手改。资源标签 `header.pelicanTest` 叫「模型检测」，页面 H1 仍可叫鹈鹕。

## 生图失败

Studio 给中文原因：版权 / 参考图太小 / 读不到图。不要把上游英文和 Request id 甩到脸上。原文仍落 `async_task_billing.error_message` 给内部排。

思考动画必须进 `.t2i-record-session`，新消息滚视觉中心。确认卡剥未闭合 JSON，参数可点选。参考图 ≤4MB 的 R2 CORS 失败回退同源代理。

## Agent Chat

token 走 WebSocket subprotocol，不进 URL。分享页 `force-dynamic`，不进 ISR、不进 sitemap、robots Disallow。排「分享为什么没缓存」按这一档。

父会话不要随便加步数硬停和 `maxOutputTokens`。Explore 和 Role 可以有自己的上限。人说「为啥停下来了」先看是不是打满 4096，不要先怪 12 步。

设备写操作 v4 出网页批准卡，不要本机弹窗。Mac 没有安全下载链就写「待真机验证」，不要编 URL。

## 采集

输入框、Key、Agent 消息不要挂 `data-ph-capture`。浏览器事件走同源 `/ingest`，转发前剥 Cookie。PostHog 不算账。
