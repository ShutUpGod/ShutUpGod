import { Router } from 'express';
import { catchAsync } from '../middleware/errorHandler';

const router = Router();

// TODO: 实现文档管理相关路由
router.get('/', catchAsync(async (req, res) => {
  res.json({ status: 'success', data: { documents: [] } });
}));

export default router;