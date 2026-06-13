import { Request, Response, NextFunction } from 'express';
import { recommendService, RecommendService, RecommendInput } from '../services/recommend.service';

export class RecommendController {
  private service: RecommendService;

  constructor(service = recommendService) {
    this.service = service;
  }

  recommend = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { currentBrand, currentSize, footLength, footWidth, productBrand, category, availableSizes, fitPreference, inseamLength } = req.body;

      // ── Validate required fields ──────────────────────────────────────────
      const missing: string[] = [];
      if (!currentBrand) missing.push('currentBrand');
      if (!currentSize) missing.push('currentSize');
      if (!productBrand) missing.push('productBrand');

      if (missing.length > 0) {
        res.status(400).json({
          status: 'fail',
          message: `Missing required field(s): ${missing.join(', ')}`,
        });
        return;
      }

      // ── Build service input ───────────────────────────────────────────────
      const input: RecommendInput = {
        currentBrand,
        currentSize,
        productBrand,
        ...(footLength !== undefined && { footLength: Number(footLength) }),
        ...(footWidth !== undefined && { footWidth: String(footWidth) }),
        ...(category !== undefined && { category: String(category) as any }),
        ...(availableSizes !== undefined && { availableSizes: Array.isArray(availableSizes) ? availableSizes.map(String) : undefined }),
        ...(fitPreference !== undefined && { fitPreference: fitPreference as any }),
        ...(inseamLength !== undefined && { inseamLength: Number(inseamLength) }),
      };

      const result = this.service.recommend(input);

      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  };
}

export const recommendController = new RecommendController();
