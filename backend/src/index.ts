import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import swaggerJsDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import dotenv from 'dotenv';

import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';
import { authMiddleware } from './middleware/auth';
import logger from './utils/logger';
import { connectRedis } from './utils/redis';

// 路由导入
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import projectRoutes from './routes/projects';
import taskRoutes from './routes/tasks';
import materialRoutes from './routes/materials';
import supplierRoutes from './routes/suppliers';
import expenseRoutes from './routes/expenses';
import attendanceRoutes from './routes/attendance';
import qualityRoutes from './routes/quality';
import documentRoutes from './routes/documents';
import reportRoutes from './routes/reports';
import dashboardRoutes from './routes/dashboard';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// 限流配置
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15分钟
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // 限制每个IP每15分钟最多100个请求
  message: {
    error: '请求过于频繁，请稍后再试',
    retryAfter: '15分钟'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Swagger配置
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '园林绿化工程管理系统API',
      version: '1.0.0',
      description: '园林绿化建设工程管理系统的后端API文档',
      contact: {
        name: '园林工程团队',
        email: 'support@landscape-management.com'
      },
    },
    servers: [
      {
        url: process.env.NODE_ENV === 'production' 
          ? 'https://api.landscape-management.com' 
          : `http://localhost:${PORT}`,
        description: process.env.NODE_ENV === 'production' ? '生产环境' : '开发环境'
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'], // API文档注释的文件路径
};

const swaggerSpec = swaggerJsDoc(swaggerOptions);

// 中间件配置
app.use(helmet()); // 安全头部
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://landscape-management.com', 'https://www.landscape-management.com']
    : ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
}));
app.use(compression()); // 响应压缩
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } })); // 日志
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 应用限流
app.use('/api/', limiter);

// 静态文件服务
app.use('/uploads', express.static('uploads'));

// API文档
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: '园林工程管理系统 API',
}));

// 健康检查
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    version: '1.0.0'
  });
});

// API路由
app.use('/api/auth', authRoutes);
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/projects', authMiddleware, projectRoutes);
app.use('/api/tasks', authMiddleware, taskRoutes);
app.use('/api/materials', authMiddleware, materialRoutes);
app.use('/api/suppliers', authMiddleware, supplierRoutes);
app.use('/api/expenses', authMiddleware, expenseRoutes);
app.use('/api/attendance', authMiddleware, attendanceRoutes);
app.use('/api/quality', authMiddleware, qualityRoutes);
app.use('/api/documents', authMiddleware, documentRoutes);
app.use('/api/reports', authMiddleware, reportRoutes);
app.use('/api/dashboard', authMiddleware, dashboardRoutes);

// 404处理
app.use(notFoundHandler);

// 错误处理
app.use(errorHandler);

// 启动服务器
async function startServer() {
  try {
    // 尝试连接Redis（可选）
    const redisClient = await connectRedis();
    if (redisClient) {
      logger.info('✅ Redis连接成功');
    } else {
      logger.info('⚠️  Redis连接失败，使用内存缓存');
    }

    app.listen(PORT, () => {
      logger.info(`🚀 园林工程管理系统服务器启动成功`);
      logger.info(`📍 服务地址: http://localhost:${PORT}`);
      logger.info(`📚 API文档: http://localhost:${PORT}/api-docs`);
      logger.info(`🏥 健康检查: http://localhost:${PORT}/health`);
      logger.info(`🌍 环境: ${process.env.NODE_ENV || 'development'}`);
      logger.info(`💾 数据库: SQLite (开发环境)`);
    });
  } catch (error) {
    logger.error('服务器启动失败:', error);
    process.exit(1);
  }
}

// 优雅关闭
process.on('SIGTERM', () => {
  logger.info('收到SIGTERM信号，正在优雅关闭服务器...');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('收到SIGINT信号，正在优雅关闭服务器...');
  process.exit(0);
});

// 未捕获的异常处理
process.on('uncaughtException', (error) => {
  logger.error('未捕获的异常:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('未处理的Promise拒绝:', { reason, promise });
  process.exit(1);
});

startServer();