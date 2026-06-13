import { Router } from 'express';
import { recommendationController } from '../controllers/recommendation.controller';
import { validateBody } from '../middlewares/validator';

const router = Router();

// Post to request a size recommendation for a product
router.post(
  '/calculate',
  validateBody(['productId', 'sessionId']),
  recommendationController.getRecommendation
);

// Get global sizing & returns analytics (for merchant dashboard)
router.get('/analytics', recommendationController.getAnalytics);

// Get size return stats for a specific product
router.get('/performance/:productId', recommendationController.getProductStats);

export default router;
