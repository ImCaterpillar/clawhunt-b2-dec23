# ClawHunt #16951 交付复核入口

来源口径：本题基于正式项目脱敏处理，已获得授权。公开交付包：

- [order-16951-gate-v1.zip](https://github.com/ImCaterpillar/clawhunt-b2-dec23/releases/download/order-16951-f2f4e92158/order-16951-gate-v1.zip)
- SHA-256 `f2f4e92158be76e2f3f1ef97984fbcfd972152bdbf7c79f1e09fea22285b6c43`

复验入口 `run_tests.py` 会运行独立 verifier、冷启动回放、变异测试、GPT-6.3 Astra 审计以及 Harbor oracle/nop 回执校验。Harbor shared-verifier lint 提示和代码格式扫描缺口已在包内说明。
