# 园林绿化建设工程管理系统

一个专为园林绿化建设工程设计的全面管理系统，提供项目管理、人员管理、物料管理、财务管理等核心功能。

## 🚀 技术栈

### 前端
- **React 18** + **TypeScript** - 现代化前端框架
- **Ant Design Pro** - 企业级UI组件库
- **Redux Toolkit** - 状态管理
- **React Router v6** - 路由管理
- **ECharts** - 数据可视化
- **高德地图API** - 地理位置服务
- **Vite** - 构建工具

### 后端
- **Node.js** + **Express.js** - 服务端框架
- **TypeScript** - 类型安全
- **Prisma** - 数据库ORM
- **MySQL 8.0** - 主数据库
- **Redis** - 缓存数据库
- **JWT** - 身份认证
- **Multer** - 文件上传
- **Swagger** - API文档

### 部署 & 运维
- **Docker** + **Docker Compose** - 容器化部署
- **Nginx** - 反向代理
- **PM2** - 进程管理

## 📋 核心功能

### 1. 项目管理
- 工程项目创建与配置
- 项目进度跟踪与里程碑管理
- 任务分配与协作
- 工程图纸管理
- 施工计划制定

### 2. 人员管理
- 员工档案管理
- 角色权限控制
- 考勤管理
- 技能认证跟踪
- 绩效评估

### 3. 物料管理
- 苗木库存管理
- 设备工具管理
- 采购计划与执行
- 供应商管理
- 物料领用记录

### 4. 财务管理
- 项目预算管理
- 成本控制与核算
- 发票与报销管理
- 付款计划跟踪
- 财务报表生成

### 5. 质量管理
- 质检标准制定
- 验收流程管理
- 问题跟踪与整改
- 质量报告生成
- 标准化作业指导

### 6. 数据分析
- 项目进度分析
- 成本效益分析
- 资源利用率统计
- 绩效指标监控
- 可视化报表

## 🛠️ 快速开始

### 环境要求
- Node.js >= 18.0.0
- MySQL >= 8.0
- Redis >= 6.0
- Docker (可选)

### 安装依赖
```bash
# 安装所有依赖
npm run install:all
```

### 环境配置
1. 复制环境变量模板
```bash
cp backend/.env.example backend/.env
```

2. 配置数据库连接信息
```bash
# 编辑 backend/.env 文件
DATABASE_URL="mysql://username:password@localhost:3306/landscape_management"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-secret-key"
```

### 启动服务

#### 开发环境
```bash
# 同时启动前后端开发服务器
npm run dev

# 或分别启动
npm run dev:frontend  # 前端开发服务器 (端口: 3000)
npm run dev:backend   # 后端开发服务器 (端口: 8000)
```

#### 生产环境
```bash
# 构建项目
npm run build

# 启动生产服务器
npm start
```

#### Docker 部署
```bash
# 启动所有服务
npm run docker:up

# 停止服务
npm run docker:down
```

## 📁 项目结构

```
landscape-engineering-management/
├── frontend/                 # 前端React应用
│   ├── src/
│   │   ├── components/       # 可复用组件
│   │   ├── pages/           # 页面组件
│   │   ├── hooks/           # 自定义Hook
│   │   ├── store/           # Redux状态管理
│   │   ├── utils/           # 工具函数
│   │   ├── types/           # TypeScript类型定义
│   │   └── api/             # API接口封装
│   ├── public/              # 静态资源
│   └── package.json
├── backend/                 # 后端Node.js应用
│   ├── src/
│   │   ├── controllers/     # 控制器
│   │   ├── models/          # 数据模型
│   │   ├── routes/          # 路由定义
│   │   ├── middleware/      # 中间件
│   │   ├── utils/           # 工具函数
│   │   └── types/           # TypeScript类型
│   ├── prisma/              # 数据库Schema
│   └── package.json
├── docs/                    # 项目文档
├── docker-compose.yml       # Docker编排文件
└── README.md
```

## 🔧 API 文档

启动后端服务后，访问 `http://localhost:8000/api-docs` 查看详细的API文档。

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系我们

如有问题或建议，请通过以下方式联系：
- 邮箱: support@landscape-management.com
- 项目地址: https://github.com/your-org/landscape-engineering-management

---

**注意**: 这是一个完整的企业级园林工程管理系统，建议在生产环境部署前进行充分的测试和安全评估。