开源脚本不是桌面产品。人不会打开这个仓来聊天。它帮窗口和壳把包发出去。

仓：`aicodewith-team/happymomo_desktop_oss`（私有）。Shell。这一年 1 次 commit、0 个 PR。

它干什么。HappyMoMo 桌面的开源脚本和发布辅助。CLI 配置、OSS 托管、minisign 验签。合 main 自动发布。提交很少，职责很窄。

为什么还要单独一栏。窗口改卡片，壳改安装器，发布脚本如果塞进那两个仓，发版会把产品改动和签名脚本绑死。脚本仓可以几乎不动，仍把 `happymomo_desktop` 这条线接上。

模块含义。这里没有窗口，没有主进程。`happymomo_desktop_v2` 是脸。`happymomo_desktop_electron` 是手。这里是把包装上船的绳子。

感性逻辑。一年只交一次，不等于可有可无。发布辅助存在，桌面才敢按不同钟点发。
