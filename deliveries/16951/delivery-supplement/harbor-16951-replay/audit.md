# 本地审计记录

- 范围：`workspace/solution.py`、`reference/reference.py`、`verifier/grade.py`、三份合成场景、变异脚本和回放脚本。
- 独立性：`verifier/grade.py` 仅解析候选 JSON 和输入场景，独立计算截止口径、占量和通知期望，不导入候选或参考实现。
- 已核：8 件足量恢复、4 件不足不部分扣减、截止后一秒支付、错误解散通知更正一次、已发货保护、10 次竞态、一空交失败、冷建重复回放。
- 模型试做：当前为 `pending_external_trial`。必须补充 GPT-6.3 Astra 的真实会话轨迹、token 用量、等待秒数、改动清单和重放结果后才可把 M6 改为通过。
- 限制：本地未调用 Harbor CLI，也未接入客户生产系统。Dockerfile 是兼容入口，正式 Harbor 构建时需由交付总控在目标环境记录实际镜像摘要和 sqlite3 版本。
