import { Router } from 'express';
import { catchAsync } from '../middleware/errorHandler';

const router = Router();

// TODO: 实现仪表板数据相关路由
router.get('/stats', catchAsync(async (req, res) => {
  res.json({ 
    status: 'success', 
    data: { 
      totalProjects: 0,
      activeProjects: 0,
      totalUsers: 0,
      totalMaterials: 0
    } 
  });
}));

export default router;