# 8621｜房产中介 Visual Coding 题包

## 栖居房产·上架前核对

这是一道 B1 前端题包。场景取自房产中介顾问把房源交给发布团队之前的资料核对工作。题面按正式项目脱敏并已获得授权。成品使用本题制作的合成数据和原创建筑示意图，未放入真实生产数据、凭证、个人隐私、第三方图片或地图。

### 交付内容

| 路径 | 用途 |
| --- | --- |
| `TASK.md` | 原始需求、两轮演进和输入约束 |
| `inputs/listings.json` | 8 条合成房源、区域、户型、面积、预算和核对字段 |
| `inputs/brand-mark.svg` | 原创几何标记 |
| `src/` | React + TypeScript + Vite 参考成品源码 |
| `dist/` | 已构建可运行成品 |
| `rubric/rubric.yaml` | 视觉、功能、定量的二值验收条件 |
| `verifier/` | 独立 Python 结构、数据和 HTTP 校验器 |
| `evidence/` | 浏览器、构建、负例与来源扫描记录 |
| `SOURCES.md` / `RIGHTS.md` | 来源、许可证及训练/评测/改写授权 |
| `Dockerfile` / `docker-compose.yml` | 干净环境静态服务复验 |

## 启动

直接使用已构建包

```bash
python3 -m http.server 4173 --directory dist
```

从源码构建需要 Node.js 20.18.1、npm 10.8.2

```bash
npm ci
npm run build
python3 -m http.server 4173 --directory dist
```

Docker Compose

```bash
docker compose up --build -d
python3 verifier/run_verifier.py --base-url http://127.0.0.1:8080 --out evidence/results.json
```

## 交互范围

页面支持按名称/编号、区域、户型和总价上限筛选。结果支持按总价、面积和缺项排序。卡片展示面积、户型、区域、单价和计算后的总价。选中草稿后逐项勾核名称、价格、面积户型、区域楼层、封面说明和对外介绍。六项完成后才能打开公开预览。预览隐藏内部编号、备注和质检状态。摘要可复制，浏览器不允许剪贴板时会给出可选文本回退。

## 复验

```bash
python3 verifier/audit_spec.py --report evidence/spec.json
python3 verifier/run_verifier.py --base-url http://127.0.0.1:8080 --out evidence/results.json
python3 verifier/web_checks.py --report evidence/web.json
python3 verifier/web_checks.py --uniqueness-report evidence/uniqueness.json
```

`evidence/browser-test.json` 是本机 Playwright Chromium headless shell 131.0.6778.33 在 1440×900 和 390×844 的实测回执。独立 QA 另用 Chrome 159.0.8154.113 复开。Windows WSL 的 Compose 回执由独立复核代理写入 `evidence/compose-test.json`，若该文件不存在，表示该环境尚未回传，不能把本机静态服务结果冒称 Compose 结果。

## 边界

这是离线参考原型，不接入 CRM、地图、支付、账号、生产发布接口或真实房源。可预览仅表示六项资料已核对，不代表产权、法律、图片版权或平台审核完成。已实测 Chromium 和本机静态服务，Safari、移动真机和生产部署未实测。
