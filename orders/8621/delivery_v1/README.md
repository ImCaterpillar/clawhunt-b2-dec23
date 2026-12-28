# 8621｜房产中介 Visual Coding 题包：房源上架质检台

这是一个独立的中等难度前端题包，场景是房产顾问在把房源交给发布团队前，逐项核对资料并生成公开预览。题目采用合成草稿与原创矢量标记，不含真实房源、住址、联系人、交易记录或外部接口。

## 目录

- `01-original-requirement.md`：脱敏后的真实工作交办和两轮演进
- `02-input-materials/`：合成房源草稿、设计输入和素材说明
- `03-reference-app/`：React + TypeScript + Vite 参考成品，含已构建的 `dist/`
- `04-rubric.md`：视觉、功能、定量结果三组可判定标准
- `sources.json`、`LICENSES.md`：逐项来源、许可证和训练/评测/改写授权
- `tests/verify.mjs`：不依赖第三方包的独立目录和内容检查
- `evidence/`：独立测试、冷启动和浏览器实测记录

## 冷启动

已有构建包可直接运行。

```bash
cd 03-reference-app
python3 -m http.server 4173 --directory dist
# 浏览器打开 http://127.0.0.1:4173/
```

若需要从源码重建，使用 Node.js 20.19+ 与 pnpm。

```bash
cd 03-reference-app
pnpm install
pnpm run build
python3 -m http.server 4173 --directory dist
```

构建只使用 `react`、`react-dom`、`@vitejs/plugin-react`、`typescript` 和 `vite`。成品运行阶段不请求 CDN、字体、地图、账号或客户私有服务。

## 独立复验顺序

```bash
node tests/verify.mjs
# 另开终端启动静态服务后，再按 README 与 evidence/browser-test.md 走浏览器流程
```

本题独有 `scene_id=real-estate-publish-gate-00339`。主线是“草稿上架质检和发布预览”，不是房源搜索、租售 shortlist 或带看排程。

## 真实边界

- 参考成品是离线原型，数据均为合成示意，不能接入生产 CRM、真实房源、地图、支付或发布接口。
- “发布就绪”只代表本页所列字段均已勾核，不代表法律、产权、图片版权或平台审核已经完成。
- 浏览器实测在本机 Chromium 完成，Safari、移动真机和生产部署未实测。
