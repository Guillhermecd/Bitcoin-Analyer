import { Router } from 'express';

import authMiddleware from '../middlewares/authMiddleware.js';
import { getMarketSummary, getAnalysis } from '../controllers/marketController.js';

const router = Router();

router.get('/market/summary', authMiddleware, getMarketSummary);
router.get('/analysis', authMiddleware, getAnalysis);

export default router;
