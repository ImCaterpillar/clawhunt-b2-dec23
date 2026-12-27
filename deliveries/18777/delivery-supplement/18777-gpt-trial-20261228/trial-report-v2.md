# 18777 GPT-6.3 Astra clean-room replay v2

- 模型：`gpt-6.3-astra`
- `local_small_model_used=false`
- `external_api_used=false`
- 输入仍是任务说明、需求、starter workspace、公开 rubric 和公开素材
- 原始 GPT 运行轨迹保留在本目录的 `codex-events.jsonl`、`model_output.txt`、`model.patch` 和 `model-trial-metadata.json`

## 独立复验

- reference：42 项断言，`100.0`，全部通过
- mutation：10 个命名变异全部被拒绝，`all_rejected=true`
- v2 复验新增四个直接覆盖项，分别检查短月恢复锚点、币种保持、退款后余额保持和重复 webhook 只生成一张发票
- mutation 通过判定改为任一断言失败即拒绝，避免 95 分左右的错误实现被误报为通过

## 边界

这是 GPT-6.3 Astra 的真实 clean-room 生成与本地独立复验记录。它补强了 mutation gate 证据，仍不等同于 Harbor 原生 reward，也不替代平台人工验收。
