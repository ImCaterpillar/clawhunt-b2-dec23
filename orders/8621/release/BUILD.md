# 构建和验收说明

## 本机冷构建

```bash
node --version        # 20.18.1
npm --version         # 10.8.2
npm ci
npm run build
```

`npm ci` 使用锁定的 `package-lock.json`。构建产物为 `dist/index.html` 和 `dist/assets/`，没有需要运行时下载的资源。

## 静态运行

```bash
python3 -m http.server 4173 --directory dist
curl -fsS http://127.0.0.1:4173/ | grep -q '栖居房产'
```

## Compose 运行

```bash
docker compose -f docker-compose.yml up --build -d
python3 verifier/run_verifier.py --base-url http://127.0.0.1:8080 --out evidence/results.json
docker compose -f docker-compose.yml down
```

Compose 仅提供 `dist/` 的静态服务，运行时不安装依赖。Mac 本机没有 Docker 时不要把该步骤改报为已实测，使用 `evidence/compose-test.json` 的真实回执。
