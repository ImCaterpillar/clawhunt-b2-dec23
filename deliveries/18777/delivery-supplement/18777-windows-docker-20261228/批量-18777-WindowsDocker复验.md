# #18777 Windows Docker/WSL 补充复验

- 复验时间：2026-12-28
- 目标：Windows Docker Desktop 4.65.0，Docker Engine 29.2.1，linux/amd64，Compose v5.1.0，WSL2 Ubuntu
- 题包：`.local/build-18777-20261228/`
- 目标目录：`C:\Users\Caterpillar\clawhunt_target\18777\`
- 原始 compose 的 `postgres:16-alpine` 拉取因 Windows credential helper 报错，保留原文件不改，使用临时 override 切换到本机已有 `postgres:16.4`。这次回放是 Docker Compose 回放，不是 Harbor 原生 reward。

## 结果

- Dockerfile 构建：通过，Python 3.12-slim，应用镜像成功构建
- Postgres：`postgres:16.4`，healthcheck 通过
- Django migration：通过
- `/api/health`：HTTP 200，返回 UTC `2027-01-31T16:00:00+00:00`
- Docker 容器内 pytest：`PYTHONPATH=/app pytest -q`，2 passed
- Windows/WLS verifier starter：14.17/100，`passed=false`，符合含病灶初始工程预期
- Windows/WSL verifier reference：100/100，38/38 assertions，`passed=true`
- Windows/WSL verifier alternate：100/100，38/38 assertions，`passed=true`
- Windows/WSL 10 个 mutation：全部低于 60 分，`all_rejected=true`
- 额外契约矩阵：带时区的 UTC 归一化、2028 闰年 2 月 29 日、退款 33.3333% 分行四舍五入均通过

## 证据

- `windows-reproduce.json`
- `windows-reference.json`
- `windows-alternate.json`
- `windows-mutants.json`
- `compose-ps.txt`

## 边界

- 本轮没有运行 Harbor CLI，也没有 GPT-6.3 Astra 盲试，因此不能写成 Harbor 原生验收或完整交付闸门通过。
- `postgres:16-alpine` 原始镜像没有在本机成功拉取，使用已有 `postgres:16.4` 临时 override，原始 compose 未改动。
