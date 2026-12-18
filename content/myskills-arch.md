## 两份 skill

### design-system-theming

可复用、多主题的设计系统。token、多主题 CSS、前端 UI 规范。给后来还原公开站、接产品页时当约束，而不是每次现场发明颜色。

### aicodewith-image-generation

文生图 / 图生图 / 图片编辑。走 `https://api.aicodewith.com`。

强制确认：模型、比例、数量、质量、分辨率。支持参考图分析、任务轮询、失败重试。常见坑位写在 skill 里：Telegram 回传、IP / Logo 吉祥物、网站横幅。

## 为什么单独建仓

Havliand / Hermes / 后来的 zeus 都要同一份流程。skill 正文不进产品仓，避免密钥和业务代码混在一起。
