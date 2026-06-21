import { Router } from 'express';

import authRoutes from './authRoutes.js';
import marketRoutes from './marketRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/', marketRoutes);

export default router;
