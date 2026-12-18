鉴权走 Supabase JWT，不是自家 JWT。登录页直连 Supabase。

开票金额口径：补开手续费在独立 `orders.business_type='invoice_makeup'`，发票仍挂原充值单。后台必须显示「原充值实付 + 已付补开费」，不能只读原订单金额。
