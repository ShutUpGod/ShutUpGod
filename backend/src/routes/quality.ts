import { Router } from 'express';
import { catchAsync } from '../middleware/errorHandler';

const router = Router();

// TODO: 实现质量管理相关路由
router.get('/', catchAsync(async (req, res) => {
  res.json({ status: 'success', data: { qualityChecks: [] } });
}));

export default router;