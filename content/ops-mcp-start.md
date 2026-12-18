只读点查，禁止全表扫。挂在个人 Cloudflare 账号，不是产品账号。Hyperdrive `ops-pg` 连生产只读，不是任意 SQL。JS 数组绑进 Postgres 要传它认得的字面量，否则 Hyperdrive 报畸形数组，人会以为只读库挂了。

工具分 PG 点查和 SLS 点查。用户丢邮箱或 `req_`，先点查，再看流水。不要先 SELECT *。企微归档不在本仓。排障走只读 MCP。写生产走运营后台 JSON + diff。两套闸门不要合成一条「帮我改一下」。
