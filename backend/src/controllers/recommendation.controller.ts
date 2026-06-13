import { Request, Response, NextFunction } from 'express';
import { recommendationService, RecommendationService } from '../services/recommendation.service';

export class RecommendationController {
  private service: RecommendationService;

  constructor(service = recommendationService) {
    this.service = service;
  }

  getRecommendation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const {
        userId,
        productId,
        sessionId,
        heightCm,
        weightKg,
        chestCm,
        waistCm,
        hipsCm,
        preferredFit,
      } = req.body;

      const recommendation = await this.service.calculateRecommendation({
        userId,
        productId,
        sessionId,
        heightCm: heightCm ? Number(heightCm) : undefined,
        weightKg: weightKg ? Number(weightKg) : undefined,
        chestCm: chestCm ? Number(chestCm) : undefined,
        waistCm: waistCm ? Number(waistCm) : undefined,
        hipsCm: hipsCm ? Number(hipsCm) : undefined,
        preferredFit,
      });

      res.status(200).json({
        status: 'success',
        data: { recommendation },
      });
    } catch (err) {
      next(err);
    }
  };

  getAnalytics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const analytics = await this.service.getDashboardAnalytics();
      res.status(200).json({
        status: 'success',
        data: { analytics },
      });
    } catch (err) {
      next(err);
    }
  };

  getProductStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { productId } = req.params;
      const stats = await this.service.getProductPerformance(productId);
      res.status(200).json({
        status: 'success',
        data: { stats },
      });
    } catch (err) {
      next(err);
    }
  };
}
export const recommendationController = new RecommendationController();
