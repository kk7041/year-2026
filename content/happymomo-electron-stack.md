这只「手」的提交数字比窗口仓少得多。少不是停滞，而是发版时钟刻意分离的结果——人已经坐在电脑前了，首先考验的是这只手够不够稳。

| | |
| --- | --- |
| 仓 | `aicodewith-team/happymomo_desktop_electron` |
| 可见 | 私有 |
| 语言 | TypeScript |
| 模块 | Electron 壳。打包、主进程、preload、Windows NSIS |
| 2026 commit | 17 |
| 2026 PR | 6 |

在 `happymomo_desktop` 体系中，脸在 `happymomo_desktop_v2`，绳子在 `happymomo_desktop_oss`。三份仓不是同一个项目的三个子目录，而是三条各自独立运转的交付线：本仓没有设置卡片，没有聊天滚轴，也没有对象存储验签脚本。三者咬合方式见 v2 架构页。