import { Router } from 'express';
import { recommendController } from '../controllers/recommend.controller';

const router = Router();

// POST /api/v1/recommend – get a size recommendation
router.post('/', recommendController.recommend);

// POST /api/v1/recommend/explain-recommendation – get Bedrock explanation
router.post('/explain-recommendation', recommendController.explainRecommendation);

export default router;
