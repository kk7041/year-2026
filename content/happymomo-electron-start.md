`happymomo_desktop_electron` 是 `happymomo_desktop` 线里独立出来的原生壳仓库，承接桌面打包、Electron 主进程、preload 桥接与 Windows 安装器。渲染层在 `happymomo_desktop_v2`，发布脚本在 `happymomo_desktop_oss`。

### 协作与隔离原则

- **主进程守住权限边界**：人已经坐在电脑前了，他双击的是桌面壳，不是网页标签。preload 是壳向脸敞开的那条窄缝，只暴露经过审视的本机能力。
- **别越界写业务**：不要把工具 OTA 或设置卡片塞进主进程，那是 `happymomo_desktop_v2` 的产品面；也不要把对象存储上传和 minisign 验签塞进来，那是 `happymomo_desktop_oss` 的职责。
- **密钥不进仓**：签名私钥与敏感凭证一律放在仓库之外。

### 2026 年的关键节点

- **八月**：收拢桌面设置与打包流程。
- **九月**：补齐 Windows 全链路——工具检测、安装、启动与 NSIS 安装器。macOS 能打开不等于 Windows 能用，没有 NSIS 安装器，Windows 用户的双击就没有下文。

全年 17 次 commit、6 个 PR。数字少于 v2，是因为这只手必须比脸更稳：壳层一旦抖动，窗口再精致也打不开。遇到启动崩溃，第一反应应该是查这里，而不是去改卡片文案。手和脸可以一起长大，但绝不能被绑在同一天一起发版。