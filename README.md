# 第七封信

> 收藏那些永远不会发送出去的话

一个沉浸式的私人数字情绪档案馆，为"未送达的情感"建造的私人博物馆。

## 特性

- 🎭 **入馆仪式** - 每一次提交都是一次展品入馆
- 🤖 **AI 馆长** - 温柔的旁观者，为每一份情感命名
- 🔐 **隐私优先** - 默认本地存储，原文默认不保存
- ✨ **精致动效** - 优雅的分层揭示动画
- 🎨 **博物馆美学** - 深邃夜空背景 + 琥珀金点缀

## 快速开始

### 环境要求

- Node.js 18+
- pnpm 8+

### 安装

```bash
# 克隆项目
git clone <your-repo>
cd museum

# 安装依赖
pnpm install

# 复制环境变量模板
cp .env.example .env

# 编辑 .env，填入您的 OpenAI API Key
# OPENAI_API_KEY="sk-your-key-here"
```

### 启动

```bash
pnpm dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
pnpm build
pnpm start
```

## 配置

### 方式一：通过界面配置（推荐）

访问 http://localhost:3000/settings 页面，选择 AI 服务商并填写 API Key。

**支持的 AI 服务商：**

| 服务商 | Base URL | 推荐模型 |
|--------|----------|----------|
| 🌋 火山方舟 | `https://ark.cn-beijing.volces.com/api/v3` | doubao-seed-2-0-lite-260215 |
| 🤖 OpenAI | `https://api.openai.com/v1` | gpt-4o-mini |
| 💧 硅基流动 | `https://api.siliconflow.cn/v1` | Qwen/Qwen2.5-7B-Instruct |
| ⚙️ 自定义 | - | - |

### 方式二：通过环境变量配置

在 `.env` 文件中配置以下环境变量：

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `DATABASE_URL` | SQLite 数据库路径 | `file:./dev.db` |
| `OPENAI_API_KEY` | API Key（必填） | - |
| `OPENAI_BASE_URL` | API Base URL | `https://ark.cn-beijing.volces.com/api/v3` |
| `OPENAI_MODEL` | 模型名称 | `doubao-seed-2-0-lite-260215` |
| `MUSEUM_NAME` | 博物馆名称 | `第七封信` |

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **动效**: Framer Motion
- **数据库**: SQLite + Prisma
- **AI**: 火山方舟 / OpenAI 兼容 API

## 项目结构

```
src/
├── app/                    # 页面
│   ├── page.tsx           # 首页
│   ├── result/            # 结果页
│   ├── collections/       # 馆藏列表
│   ├── settings/          # 配置页
│   ├── stats/             # 数据看板
│   └── api/               # API 路由
├── components/            # 组件
│   ├── layout/           # 布局组件
│   └── features/          # 功能组件
├── lib/                   # 工具库
│   ├── prisma.ts         # Prisma 客户端
│   └── utils.ts          # 工具函数
└── types/                 # TypeScript 类型
```

## 页面说明

1. **首页** - 输入未送达的话，触发生成馆藏
2. **结果页** - 展示 AI 生成的馆藏卡，支持保存和导出
3. **我的馆藏** - 浏览、搜索、筛选历史馆藏
4. **配置页** - 配置 API Key 和保存策略
5. **数据看板** - 查看匿名聚合的统计数据

## 设计原则

- **隐私优先**: 默认本地存储，默认不保存原文
- **克制设计**: 不评判、不劝导、不强行正能量
- **仪式感**: 每次操作都像一次展品入馆

## License

MIT
