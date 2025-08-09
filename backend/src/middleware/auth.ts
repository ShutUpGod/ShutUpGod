import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { CustomError } from './errorHandler';
import { cache } from '../utils/redis';

const prisma = new PrismaClient();

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    username: string;
    email: string;
    role: string;
    isActive: boolean;
  };
}

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // 获取token
    let token: string | undefined;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new CustomError('请先登录以访问此资源', 401);
    }

    // 验证token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new CustomError('JWT密钥未配置', 500);
    }

    const decoded = jwt.verify(token, jwtSecret) as { id: string; iat: number };

    // 检查用户是否仍然存在
    const cacheKey = `user:${decoded.id}`;
    let currentUser = await cache.get(cacheKey);

    if (!currentUser) {
      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          isActive: true,
          lastLogin: true,
        },
      });

      if (!user) {
        throw new CustomError('该用户已不存在', 401);
      }

      if (!user.isActive) {
        throw new CustomError('该用户账户已被禁用', 401);
      }

      currentUser = user;
      // 缓存用户信息15分钟
      await cache.set(cacheKey, currentUser, 900);
    }

    // 将用户信息添加到请求对象
    req.user = currentUser;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      next(new CustomError('无效的身份令牌', 401));
    } else if (error instanceof jwt.TokenExpiredError) {
      next(new CustomError('身份令牌已过期，请重新登录', 401));
    } else {
      next(error);
    }
  }
};

// 权限检查中间件
export const authorize = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new CustomError('请先通过身份验证', 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new CustomError('您没有权限执行此操作', 403));
    }

    next();
  };
};

// 可选身份验证中间件（不强制要求登录）
export const optionalAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    let token: string | undefined;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      const jwtSecret = process.env.JWT_SECRET;
      if (jwtSecret) {
        try {
          const decoded = jwt.verify(token, jwtSecret) as { id: string };
          
          const cacheKey = `user:${decoded.id}`;
          let currentUser = await cache.get(cacheKey);

          if (!currentUser) {
            const user = await prisma.user.findUnique({
              where: { id: decoded.id },
              select: {
                id: true,
                username: true,
                email: true,
                role: true,
                isActive: true,
              },
            });

            if (user && user.isActive) {
              currentUser = user;
              await cache.set(cacheKey, currentUser, 900);
            }
          }

          if (currentUser) {
            req.user = currentUser;
          }
        } catch (error) {
          // 忽略token验证错误，继续执行
        }
      }
    }

    next();
  } catch (error) {
    next();
  }
};