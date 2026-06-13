import { Router } from 'express';
import { recommendController } from '../controllers/recommend.controller';

const router = Router();

// POST /api/v1/recommend – get a size recommendation
router.post('/', recommendController.recommend);

export default router;
