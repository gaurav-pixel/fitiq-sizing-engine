import { Request, Response, NextFunction } from 'express';
import { recommendService, RecommendService, RecommendInput } from '../services/recommend.service';

import { bedrockService } from '../services/bedrock.service';

export class RecommendController {
  private service: RecommendService;

  constructor(service = recommendService) {
    this.service = service;
  }

  recommend = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { currentBrand, currentSize, footLength, footWidth, productBrand, category, availableSizes, fitPreference, inseamLength, productName } = req.body;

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
        ...(productName !== undefined && { productName: String(productName) }),
        ...(footLength !== undefined && { footLength: Number(footLength) }),
        ...(footWidth !== undefined && { footWidth: String(footWidth) }),
        ...(category !== undefined && { category: String(category) as any }),
        ...(availableSizes !== undefined && { availableSizes: Array.isArray(availableSizes) ? availableSizes.map(String) : undefined }),
        ...(fitPreference !== undefined && { fitPreference: fitPreference as any }),
        ...(inseamLength !== undefined && { inseamLength: Number(inseamLength) }),
      };

      const result = await this.service.recommendEnriched(input);

      res.status(200).json({ status: 'success', data: result });
    } catch (err) {
      next(err);
    }
  };

  explainRecommendation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { category, productName, brand, recommendedSize, confidence, userMeasurements, reviewInsights, returnInsights } = req.body;

      const missing: string[] = [];
      if (!category) missing.push('category');
      if (!brand) missing.push('brand');
      if (!recommendedSize) missing.push('recommendedSize');
      if (confidence === undefined) missing.push('confidence');

      if (missing.length > 0) {
        res.status(400).json({
          status: 'fail',
          message: `Missing required field(s): ${missing.join(', ')}`,
        });
        return;
      }

      const explanationData = await bedrockService.generateExplanation({
        category,
        productName: productName || (category === 'Shoes' ? "Adidas Ultraboost Light Running Shoes" : "Jeans"),
        brand,
        recommendedSize,
        confidence: Number(confidence),
        userMeasurements: userMeasurements || {},
        reviewInsights: reviewInsights || [],
        returnInsights: returnInsights || ''
      });

      res.status(200).json({
        status: 'success',
        data: explanationData
      });
    } catch (err) {
      next(err);
    }
  };
}

export const recommendController = new RecommendController();
