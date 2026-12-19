这组数字记录的不是静态名片，而是桌面端在 2026 年从网页能力向外溢出的真实厚度。人已经坐在电脑前了，直接迎面接触的那张「脸」自然改得最勤，提交数也显著高于底层的壳与发布脚本。

| | |
| --- | --- |
| 仓 | `aicodewith-team/happymomo_desktop_v2` |
| 可见 | 私有 |
| 语言 | TypeScript |
| 模块 | 桌面渲染层。工具 OTA、设置卡片、聊天滚动 |
| 2026 commit | 41 |
| 2026 PR | 7 |

在整条 `happymomo_desktop` 体系里，相邻的「手」是 `happymomo_desktop_electron`，负责上船的「绳子」是 `happymomo_desktop_oss`。三份仓刻意保持不同的发版时钟，不揉回一处：本仓不含主进程、不含安装器、也不含验签逻辑。三者如何咬合，见「架构」页。