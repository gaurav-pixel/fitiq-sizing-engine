import { recommendationRepository, RecommendationRepository } from '../repositories/recommendation.repository';
import { productRepository, ProductRepository } from '../repositories/product.repository';
import { SizingRecommendation } from '../models/recommendation';

export interface RecommendationInput {
  userId?: string;
  productId: string;
  sessionId: string;
  heightCm?: number;
  weightKg?: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  preferredFit?: 'tight' | 'regular' | 'loose';
}

export class RecommendationService {
  private recRepo: RecommendationRepository;
  private productRepo: ProductRepository;

  constructor(recRepo = recommendationRepository, prodRepo = productRepository) {
    this.recRepo = recRepo;
    this.productRepo = prodRepo;
  }

  async calculateRecommendation(input: RecommendationInput): Promise<SizingRecommendation> {
    // 1. Fetch product sizes and physical measurements
    const sizes = await this.productRepo.findSizesByProductId(input.productId);
    
    // Stub Algorithm logic:
    // Ideally, we fetch measurements for each size, compare with user inputs (chest, waist, hips),
    // account for the preferredFit option, and run a classifier or matching score.
    // Since we are not implementing the actual AI algorithm, we return a mock recommendation.
    
    const recommendedSizeCode = sizes.length > 0 ? sizes[Math.floor(sizes.length / 2)].sizeCode : 'M';
    const mockConfidence = 0.88;

    // 2. Save recommendation to database for history/return correlation
    const savedRec = await this.recRepo.saveRecommendation({
      userId: input.userId,
      productId: input.productId,
      sessionId: input.sessionId,
      inputHeightCm: input.heightCm,
      inputWeightKg: input.weightKg,
      inputChestCm: input.chestCm,
      inputWaistCm: input.waistCm,
      inputHipsCm: input.hipsCm,
      inputPreferredFit: input.preferredFit,
      recommendedSize: recommendedSizeCode,
      confidenceScore: mockConfidence,
      algorithmVersion: 'v1.0-knn',
    });

    return savedRec;
  }

  async getDashboardAnalytics(): Promise<{
    globalReturnRate: { totalReturns: number; totalOrders: number; rate: number };
  }> {
    const returnRate = await this.recRepo.getReturnAnalytics();
    return {
      globalReturnRate: returnRate,
    };
  }

  async getProductPerformance(productId: string): Promise<any> {
    const sizeStats = await this.recRepo.getReturnAnalyticsByProduct(productId);
    return {
      productId,
      sizeStats,
    };
  }
}
export const recommendationService = new RecommendationService();
