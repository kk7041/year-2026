## 总图

```
业务群 @机器人
        │
        ▼
 飞书长连接 im.message.receive_v1
        │
        ▼
 Pi Agent（pi-agent-core / pi-ai）
        │
        ├─ 只读 query_logs → 容器 /app/logs JSONL
        │
        └─ 写操作 → 确认卡到 admin 群
                    │
                    ▼ 点确认
            客服后台 JSON
            （不直连生产库）
```

## 为什么要确认卡

后台动作会动余额、并发、Key 上限。业务群里随口一句话不能直接打接口。确认卡固定发到 admin 群，和触发群分开。

这和后来 zeus 的 coding-gates「先 diff 再确认」是同一条原则。当时还没有 zeus 仓。闸门已经先写在这里。

## 模块含义

飞书长连接只负责听。Pi Agent 只负责把话变成动作。写动作必须过确认卡。`query_logs` 只读容器里的 JSONL，不进确认流。

鉴权拿的是客服后台 token，不是生产库账号。站点根填进去就够了。不要带管理路径。

不要把生产库 URL 写进这个仓。它只当客服后台的客户端。

## 运行时

Node 22 + TypeScript。飞书 Node SDK 长连接。Docker，日志卷 `/app/logs`。JSONL 结构化日志，单文件 10MB，留 5 个。

`query_logs` 按时间、事件类型、操作类型、状态、关键词查。查错不必等人点头。改钱必须等人点头。

## 和 zeus 的分工

Admin Agent 只做「飞书里点确认改后台」。zeus 后来把排障、改仓、记忆、Harness 都收进去。不要把这个仓扩成通用管家。
