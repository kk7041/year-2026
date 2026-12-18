业务群里 @ 机器人，例如：

- 给用户赠送余额充值
- 改最大并发
- 改最大 API Key 数量

机器人把确认卡发到 `FEISHU_ADMIN_CHAT_ID`。admin 群成员点确认后才打客服后台 JSON。

查日志不用确认：「最近有没有失败的操作」走内置只读 `query_logs`。
