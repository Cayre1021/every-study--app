# 部署说明

## 平台选择

正式部署平台为 `Vercel`，原因如下：

- 原生支持 Next.js App Router
- 支持服务端 Route Handler
- 支持环境变量管理
- 支持 Preview Deploy

## 推荐环境变量

```bash
DEFAULT_MODEL_PROVIDER=mock
APP_BASE_URL=https://your-domain.vercel.app
OPENAI_API_KEY=
```

## 本地运行

```bash
npm install
npm run dev
```

## 首版部署边界

- 当前默认 Provider 为 `mock`
- 如果切换成真实模型，需要新增 Provider 实现并在服务端读取密钥
- 本地持久化目前使用 JSON 文件，Vercel 无持久化本地文件系统，因此生产部署前建议切换到 SQLite 替代方案或云数据库

## 下一步建议

1. 开发阶段继续使用本地 JSON
2. 接真实模型前先抽象 provider 配置页
3. 正式上线前把存储替换为持久化方案
