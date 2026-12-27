# 16951 Harbor 任务包（本地复验版）

本目录为离线 Harbor 兼容任务包。它补齐了题面、起始工程、独立参考实现、独立判分器、变异测试、里程碑、来源授权和 GPT 审计入口。所有业务样本都是合成数据。

## 一键本地复验

```sh
python3 tools/check.py
python3 tools/replay.py
python3 tools/mutate.py
python3 tools/audit_trial.py evidence/trial.jsonl
```

`tools/check.py` 会在临时目录运行候选和参考实现，验证 8 件与 4 件库存、截止后一秒支付、错误解散通知更正、发货保护、双终态竞态和空交失败。`tools/mutate.py` 从完整候选复制本地变体，要求正式判分器全部检出。`tools/replay.py` 清空工作卷后以同一种子冷建两次，并比对规范化业务摘要。

## 目录

- `workspace/solution.py` 可运行候选实现
- `environment/starter/legacy_app.py` 可运行旧版故障现场
- `reference/reference.py` 独立正确实现，判分器不会导入它
- `verifier/grade.py` 独立判分器，读取候选 JSON 和场景 JSON
- `tools/check.py` 全场景复验与空交负例
- `tools/mutate.py` 缺陷注入及检出率
- `tools/replay.py` 冷建、重启和换种子回放
- `tools/audit_trial.py` GPT-6.3 Astra 试做轨迹的完整性和重放审计入口
- `milestones/` 依赖图、检查点和实测记录
- `evidence/` 本轮运行、变异和审计证据

## 当前审计状态

本包已完成候选、参考、判分器、变异和回放的本地复验。GPT-6.3 Astra 独立试做必须由外部试做任务提供真实轨迹、实际 token 用量和文件差异后再写入 `evidence/trial.jsonl`。当前记录明确标为 `pending_external_trial`，不会冒充已完成。
