import { Request, Response } from 'express';

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    status: 'fail',
    message: `无法找到 ${req.originalUrl} 路径`,
    timestamp: new Date().toISOString(),
  });
};