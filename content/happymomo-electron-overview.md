壳和窗口不是同一件事。窗口要改卡片、改滚动，壳要打包、要主进程、要预加载。两件事绑在一个仓里，发版会互相卡住。

仓：`aicodewith-team/happymomo_desktop_electron`（私有）。这一年 17 次 commit、6 个 PR。

它干什么。HappyMoMo 的 Electron 壳。打包、主进程、preload。人双击图标之后，先碰到的是这一层。

为什么和 v2 拆开。渲染层改一次设置卡片，不该逼原生壳一起发。壳改一次签名或安装器，也不该拖住窗口文案。分开，两边可以按不同钟点上船。

模块含义。这里没有产品面。工具 OTA、设置卡片、聊天滚动在 `happymomo_desktop_v2`。开源脚本和验签发布在 `happymomo_desktop_oss`。八月 Electron 这份开始收设置和打包，九月补 Windows NSIS。

感性逻辑。壳是手。窗口是脸。手和脸可以一起长大，不能要求同一天换完。
