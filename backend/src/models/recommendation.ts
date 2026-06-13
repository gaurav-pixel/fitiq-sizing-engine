export interface SizingRecommendation {
  id: string;
  userId?: string;
  productId: string;
  sessionId: string;
  inputHeightCm?: number;
  inputWeightKg?: number;
  inputChestCm?: number;
  inputWaistCm?: number;
  inputHipsCm?: number;
  inputPreferredFit?: 'tight' | 'regular' | 'loose';
  recommendedSize: string;
  confidenceScore: number;
  algorithmVersion: string;
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  userId?: string;
  productId: string;
  purchasedSize: string;
  recommendationId?: string;
  orderDate: Date;
  pricePaid: number;
  status: 'purchased' | 'returned' | 'exchanged';
  isReturned: boolean;
  returnReason?: 'too_small' | 'too_large' | 'poor_quality' | 'not_as_pictured' | 'other';
  returnDate?: Date;
  customerFitFeedback?: 'runs_small' | 'fits_perfect' | 'runs_large';
}
