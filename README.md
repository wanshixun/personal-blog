# 个人博客

一个现代化的个人博客网站，包含侧边栏导航、个人资料、个人经历、项目介绍，以及带完整增删改查功能的管理后台。

## 功能特性

- **侧边栏导航** — 个人资料、个人经历、项目介绍
- **管理后台** — 登录后可管理所有内容
- **完整 CRUD** — 每个模块均支持增删改查
- **暗色主题** — 现代简洁的 UI 设计
- **JSON 文件存储** — 无需额外配置数据库，开箱即用

## 技术栈

- 前端: React + Vite + React Router
- 后端: Node.js + Express
- 数据库: JSON 文件存储
- 认证: JWT

## 快速开始

### 1. 安装依赖并构建

```bash
cd personal-blog
npm run setup
```

### 2. 启动服务

```bash
npm start
```

访问 http://localhost:3001

### 开发模式（前后端分离）

```bash
# 终端 1 - 启动后端
npm run dev:server

# 终端 2 - 启动前端（带热更新）
npm run dev:client
```

开发时访问 http://localhost:5173

## 默认管理员账号

- 用户名: `admin`
- 密码: `admin123`

## 项目结构

```
personal-blog/
├── client/          # React 前端
│   └── src/
│       ├── components/   # 公共组件（侧边栏、弹窗）
│       ├── pages/        # 页面（展示页 + 管理页）
│       └── api/          # API 请求封装
├── server/          # Express 后端
│   ├── routes/      # API 路由
│   └── database.js  # 数据库初始化
└── package.json
```

## API 接口

| 模块 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 认证 | POST | /api/auth/login | 登录 |
| 资料 | GET/POST | /api/profiles | 列表/创建 |
| 资料 | GET/PUT/DELETE | /api/profiles/:id | 详情/更新/删除 |
| 经历 | GET/POST | /api/experiences | 列表/创建 |
| 经历 | GET/PUT/DELETE | /api/experiences/:id | 详情/更新/删除 |
| 项目 | GET/POST | /api/projects | 列表/创建 |
| 项目 | GET/PUT/DELETE | /api/projects/:id | 详情/更新/删除 |

> 写操作（POST/PUT/DELETE）需要 JWT 认证
