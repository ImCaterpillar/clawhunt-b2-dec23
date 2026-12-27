# 任务说明

实现一个命令行程序，读取一个 JSON 场景文件，输出一个 JSON 报告。

命令格式：

```sh
python3 solution.py --input scenario.json --output result.json
```

输入字段为 `scenario_id`、`cutoff`、`members`、`available_stock`、`shipped_orders`、`events`。`members` 是 `{id, paid_at, qty}` 列表，`events` 可以是 `payment`、`expiry`、`recovery`、`restart`。付款时间早于或等于 `cutoff` 才计入成团人数，晚于截止的付款只能进入 `late_payments`。

输出至少包含 `state`、`terminal_events`、`inventory`、`ledger`、`notifications`、`manual_queue`、`late_payments`、`replay_stable`。所有数字必须来自本次输入计算。请不要硬编码示例场景。

判分关注状态机的单终态、全量或零占用、发货保护、通知幂等和重启重放稳定性。任何无法核实的外部依赖都应失败并返回可定位错误。
