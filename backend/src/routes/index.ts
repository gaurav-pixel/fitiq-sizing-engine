import { Router } from 'express';
import productRoutes from './product.routes';
import recommendationRoutes from './recommendation.routes';
import recommendRoutes from './recommend.routes';
import gradingRoutes from './grading.routes';

import { recommendController } from '../controllers/recommend.controller';

const router = Router();

// API Health Check
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// Register routers
router.use('/products', productRoutes);
router.use('/sizing', recommendationRoutes);
router.use('/recommend', recommendRoutes);
router.use('/grade', gradingRoutes);

// Direct mapping for Feature 1
router.post('/explain-recommendation', recommendController.explainRecommendation);

export default router;
