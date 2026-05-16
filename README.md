# AI 内容生产台

面向`小团队内容运营`的单用户 Web 后台，用来把每日 AI 资讯和 AI 应用推荐整理成可编辑、可导出的内容资产。

## 当前实现

- `Next.js 16 + React 19` 的 App Router 工程骨架
- 两条核心工作流：
  - `每日 AI 资讯`
  - `应用推荐`
- 服务端研究入口：`/api/research`
- 本地持久化：`lib/data/storage.json`
- 模板库与 HTML 内容槽位预览
- 适合直接交接给 Open-design 的页面与结构说明文档

## 本地启动

```bash
npm install
npm run dev
```

然后访问 `http://localhost:3000`。

## 环境变量

可选环境变量如下：

```bash
DEFAULT_MODEL_PROVIDER=mock
APP_BASE_URL=http://localhost:3000
OPENAI_API_KEY=
```

当前默认 Provider 为 `mock`，先保证流程可跑通，后续可以继续接入真实模型。

## 目录概览

- `app/`：页面与 API Routes
- `components/`：导航、研究表单、模板展示
- `lib/`：类型、Provider、研究逻辑、模板定义、本地数据层
- `docs/`：PRD、信息架构、Open-design 交接和部署文档

## V1 范围

- 输入公开链接或手动补录正文
- 生成摘要、要点、推文草稿
- 输出 HTML 海报内容槽位预览
- 不负责最终 UI 视觉设计，交由 Open-design 完成
