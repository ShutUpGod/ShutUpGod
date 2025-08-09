import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

export interface AppError extends Error {
  statusCode?: number;
  status?: string;
  isOperational?: boolean;
}

export class CustomError extends Error implements AppError {
  statusCode: number;
  status: string;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error = { ...err };
  error.message = err.message;

  // 日志记录
  logger.error('API错误:', {
    error: error.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  });

  // Prisma数据库错误
  if (err.name === 'PrismaClientKnownRequestError') {
    const message = '数据库操作失败';
    error = new CustomError(message, 400);
  }

  // Prisma验证错误
  if (err.name === 'PrismaClientValidationError') {
    const message = '数据验证失败';
    error = new CustomError(message, 400);
  }

  // JWT错误
  if (err.name === 'JsonWebTokenError') {
    const message = '无效的身份令牌';
    error = new CustomError(message, 401);
  }

  if (err.name === 'TokenExpiredError') {
    const message = '身份令牌已过期';
    error = new CustomError(message, 401);
  }

  // Joi验证错误
  if (err.name === 'ValidationError') {
    const message = err.message || '请求参数验证失败';
    error = new CustomError(message, 400);
  }

  // Multer文件上传错误
  if (err.name === 'MulterError') {
    let message = '文件上传失败';
    if (err.message === 'File too large') {
      message = '文件大小超出限制';
    }
    error = new CustomError(message, 400);
  }

  // 发送错误响应
  const statusCode = error.statusCode || 500;
  const status = error.status || 'error';

  const response = {
    status,
    message: error.message || '服务器内部错误',
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      error: err,
    }),
  };

  res.status(statusCode).json(response);
};

// 异步错误捕获包装器
export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
};