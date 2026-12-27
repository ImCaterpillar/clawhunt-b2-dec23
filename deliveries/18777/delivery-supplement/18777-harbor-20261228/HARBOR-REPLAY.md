# #18777 Harbor 回放记录

- 任务：#18777 Django billing maintenance
- 来源口径：基于正式项目脱敏处理，已获得授权。
- 这是一层 Harbor 任务包装和独立回放，不代表客户隐藏 Harbor 工程，也没有向 ClawHunt 提交。
- 执行位置：Windows 的 Ubuntu WSL，Harbor 0.28.0，Docker environment。
- 任务包：`package/`。原始交付 ZIP 没有被改写。

## 实测结果

| 运行 | trials | exceptions | reward | 结果 |
|---|---:|---:|---:|---|
| `oracle` | 1 | 0 | 1.0 | 通过 |
| `nop` | 1 | 0 | 0.0 | 未通过 |

清理掉本地模拟时产生的临时参考文件后又重跑了一轮最终包。最终 oracle 运行约 2 分 13 秒，nop 运行约 2 分 30 秒，均为 1 trial 且无异常。最终 Harbor 回执在 `evidence-clean/clawhunt-18777-wrapper-oracle-clean/` 和 `evidence-clean/clawhunt-18777-wrapper-nop-clean/`。两次早先回放仍保留在 `evidence/` 供追溯，不作为最终包的主回执。

验证器有 38 项合约检查，分为时区/日期 12、金额/币种 12、幂等和并发 8、回归 6。Oracle 的 38/38 通过，综合 100.0 分。starter 的复现分为 44.38，符合未修复基线。10 个独立变异均低于通过线，`all_rejected=true`。

`nop` 没有隐藏修复文件，reference 分数 14.17，最终 reward 为 0.0。这确认 reward 不是只要启动容器就能得到。

## 结构和限制

- `environment/` 只放 starter 工作区，故意移除了 `reference_impl.py` 和 `alternate_impl.py`。
- `solution/solve.sh` 仅在 oracle 试验中把参考实现复制进工作区，随后由独立 `tests/verify.py` 通过 JSON 行协议运行 38 项检查。
- 为了让修复后的工作区能被测试读取，task.toml 使用 `verifier.environment_mode = "shared"`。Harbor lint 对此给出 `shared-verifier` 规则并返回 1。该规则提示生产数据集通常应使用 separate，当前回放仍按官方 Harbor 运行器完成，结果以回执为准。
- 不忽略该规则时 lint 只有这一条发现。仅用 `--ignore shared-verifier` 重跑 lint 返回 0，未发现其他 lint 问题；任务包本身没有把该规则静默掉。
- 这层回放证明 reference 与变异检查可以在真实 Harbor 环境跑通，不能把它表述成客户已经提供了 Harbor 隐藏验收环境。
- GPT-6.3-astra 独立试验记录 `local_small_model_used=false`。补强后的 v2 记录为 reference 42/42 通过、10/10 变异全部拒绝。该记录与 Harbor 回放分开保存，也不等同于真实买方验收。
- 最终包 Harbor 回执中的 `task_checksum` 为 `c3e4fea8e7ae82681b49e266ccca6db9594115519ee3de67258f2d7ecc054fc9`。

## 回执和校验

- Harbor 汇总：各目录 `result.json`
- 验证输出：各 trial 的 `verifier/reproduce.json`、`reference.json`、`mutants.json`、`reward.txt`
- 原始日志：`oracle-clean-run.log`、`nop-clean-run.log`
- 运行任务包 SHA-256：见 `harbor-manifest.json`
