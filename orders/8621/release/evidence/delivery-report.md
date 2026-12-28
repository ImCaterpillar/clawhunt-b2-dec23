# 8621 交付复核报告

## 对象

- 订单：8621
- 题型：B1 Visual Coding 网站开发·房产中介·中等
- `scene_id`：`real-estate-publish-gate-00339`
- 版本：release-v1
- 成品目录：`release/`
- 主线：房源上架前核对、六字段资料门禁和客户公开预览

## 交付范围

题面、合成输入、React + TypeScript + Vite 源码、已构建 `dist/`、区域/户型/总价筛选、总价和面积排序、六项核对、公开预览、交接摘要、三组二值 rubric、Python 独立 verifier、Compose 文件、来源授权、许可证和浏览器证据均已纳入。

## 已完成复验

| 项目 | 回执 | 结论 |
| --- | --- | --- |
| npm 冷构建 | `evidence/build.log` | Node 20.18.1、npm 10.8.2、Vite 6.0.7 构建通过 |
| 结构与来源 | `evidence/spec.json` | 7/7 检查通过，8 条输入、六字段 schema、授权范围和隐私扫描通过 |
| 静态 HTTP | `evidence/static-http.json` | 主页、JS、CSS 均 HTTP 200 |
| Web 静态规则 | `evidence/web.json` | 筛选、预算、排序、预览、摘要、响应式和 scene_id 检查通过 |
| 浏览器回放 | `evidence/browser-test.json` | Playwright Chromium headless shell 131.0.6778.33，1440×900 和 390×844，14 项通过 |
| 独立 QA | `evidence/qa-summary.md` | Chrome 159.0.8154.113，多视口，94 项筛选/预算断言通过，未发现横滚、页面错误或外网请求 |
| 负例 | `evidence/negative-cases.json` | 资料门禁、非法预算、schema 缺字段和 rubric 缺组的预期拒绝均已列出 |
| AI 率清查 | `outputs/2026-12-28-clawhunt/8621/8621-local-ai-audit-final.jsonl` | 已执行。脚本对 SVG、PNG、TSX、Python、Docker 等格式列为待核，已人工复开关键画面和正文 |

## 真实边界和待核项

- Mac 本机没有 Docker，Compose 文件已提供但本报告不把本机静态服务冒称 Docker 复验。若 `evidence/compose-test.json` 不存在，Compose 仍待独立 WSL 回执。
- 浏览器自动化使用 Playwright Chromium headless shell 131.0.6778.33。独立 QA 的 Chrome 159 回执以 `qa-summary.md` 记录，原始 JSON 未复制进本包。
- 输入和建筑图均为合成/原创示意，不能用于真实房源发布、产权判断、平台审核或生产 CRM 接入。
- AI 率清查的“待核”是工具格式缺口，不是造假判断。已读正文、源码、数据和画面未见凭证、个人信息、提示词残片或未披露外链。
