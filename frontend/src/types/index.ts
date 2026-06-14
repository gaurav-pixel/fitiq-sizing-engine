// ==========================================
// FitIQ Amazon-Integrated Widget Types
// ==========================================

export interface Product {
  id: string;
  title: string;
  brand: string;
  price: number;          // In INR (₹)
  originalPrice?: number; // MRP before discount
  rating: number;         // e.g. 4.3
  reviewCount: number;
  imageUrl: string;
  sizes: string[];        // e.g. ['UK 6', 'UK 7', 'UK 8', ...]
  category: string;
  color: string;
  inStock: boolean;
  deliveryDate: string;
  seller: string;
  fabric?: string;
  hasDropWarning?: boolean;
}

export interface PreviousPurchase {
  brand: string;
  model: string;
  size: string;
  dateStr: string;
}

export interface RecommendInput {
  currentBrand: string;
  currentSize: string;
  footLength?: number;    // in cm
  footWidth?: string;     // 'narrow' | 'standard' | 'wide'
  productBrand: string;
  category?: 'Shoes' | 'T-Shirts' | 'Shirts' | 'Jeans' | 'Jackets';
  availableSizes?: string[];
  fitPreference?: 'slim' | 'regular' | 'oversized';
  inseamLength?: number;
  fabric?: string;
  productName?: string;   // New field
}

export interface CommunityFitInsight {
  size: string;
  sentiment: 'Too Small' | 'Perfect Fit' | 'Too Large';
  percentage: number;      // e.g. 68
  customerCount: number;   // e.g. 420
}

export interface BrandMapping {
  fromBrand: string;
  fromSize: string;
  toBrand: string;
  toSize: string;
  scalingReason: string;   // e.g. "Adidas runs 0.5 size smaller than Nike"
}

export interface PersonalizationIndicator {
  type: 'purchase_history' | 'return_history' | 'community_data' | 'brand_mapping' | 'foot_measurements';
  label: string;
  active: boolean;
}

export type FitLevel = 'Excellent' | 'Good' | 'Risky';

export interface PurchaseInfluence {
  brand: string;
  model: string;
  size: string;
  weight: number;          // percentage weight, e.g. 45 for 45% influence
}

export interface ComparisonView {
  customerSelectedSize: string;
  recommendedSize: string;
  differenceDescription: string; // e.g. "UK 9 might feel tight in the toe box"
  predictedReturnProbabilitySelected: number; // e.g. 35
  predictedReturnProbabilityRecommended: number; // e.g. 8
}

export interface FitComplaint {
  complaint: string;
  percentage: number;
}

export interface FitPraise {
  praise: string;
  percentage: number;
}

export interface ReviewIntelligence {
  reviewsAnalyzedCount: number;
  mostCommonComplaints: FitComplaint[];
  mostCommonPraise: FitPraise[];
  influenceDescription: string;
  aiRecommendation?: string;
  aiConfidence?: string;
}

export interface ReturnReasonStat {
  reason: string;
  percentage: number;
}

export interface ReturnIntelligence {
  historicalReturnReasons: ReturnReasonStat[];
  historicalExchangeReasons: ReturnReasonStat[];
  communitySizingOutcomes: string;
  aiSummary?: string;
}

export interface DecisionWeight {
  factor: 'purchase_history' | 'return_history' | 'community_data' | 'review_intelligence' | 'brand_mapping';
  label: string;
  weight: number;
}

export interface SizeScore {
  size: string;
  score: number;
  isHighest: boolean;
}

export interface ImpactSummary {
  returnProbabilityBefore: number;
  returnProbabilityAfter: number;
  amazonSavingsPerOrder: number;
  sellerSavingsPerOrder: number;
  carbonAvoidedKg: number;
}

export interface ReverseLogisticsDetails {
  transportationCost: number;
  warehouseCost: number;
  repackagingCost: number;
  resaleHandlingCost: number;
  totalAvoidedCost: number;
}

export interface EcosystemImpact {
  returnsSystemRole: string;
  warehouseDealsContribution: string;
  preventionScore: number;
}

export interface SizeChartEntry {
  id: string;
  brand: string;
  category: 'Shoes' | 'T-Shirts' | 'Shirts' | 'Jeans' | 'Jackets';
  ukSize: string;
  usSize: string;
  euSize: string;
  primaryMeasurementLabel: string; // e.g. "Heel-to-Toe Length" or "Chest Size"
  primaryMeasurementCm: number;   // e.g. 27.0 or 102.0
  secondaryMeasurementLabel?: string;
  secondaryMeasurementCm?: number;
}

export interface SizeTranslation {
  referenceProduct: string;
  estimatedMeasurement: number;      // e.g. 27.0
  measurementLabel: string;          // e.g. "Foot Length" or "Chest Size"
  targetProduct: string;
  recommendedSize: string;
  sourceDescription: string;         // e.g. "Official brand size charts"
}

export interface RecommendResult {
  recommendedSize: string;
  confidence: number;     // e.g. 0.94
  returnRisk: 'Low' | 'Medium' | 'High';
  returnProbability: number; // e.g. 8
  reasons: string[];
  fitLevel: FitLevel;
  communityInsights: CommunityFitInsight[];
  brandMapping: BrandMapping;
  personalizationIndicators: PersonalizationIndicator[];
  purchaseInfluence: PurchaseInfluence[];
  comparisonView: ComparisonView;
  reviewIntelligence: ReviewIntelligence;
  decisionBreakdown: DecisionWeight[];
  sizeScores: SizeScore[];
  scoreReasoningDetails: string;
  impactSummary: ImpactSummary;
  reverseLogistics: ReverseLogisticsDetails;
  returnIntelligence: ReturnIntelligence;
  ecosystemImpact: EcosystemImpact;
  sizeTranslation: SizeTranslation;
  fitPreference?: 'slim' | 'regular' | 'oversized';
  inseamLength?: number;
  fabric?: string;
  buyerConsensus?: number;
  aiExplanation?: {
    explanation: string;
    rationale: string;
    summary: string;
  };
}

export interface MerchantMetrics {
  beforeReturnRate: number;
  afterReturnRate: number;
  returnReduction: number;
  revenueSaved: number;    // e.g. 43000000 (₹4.3 Crore)
  customerSatisfactionImprovement: number;
  totalOrdersAnalyzed: number;
  mostReturnedSizes: { size: string; returnCount: number; percentage: number }[];
  topProblemProducts: {
    name: string;
    returnRate: number;
    commonReason: string;
    totalReturns: number;
  }[];
  weeklyTrend: { week: string; returnRate: number }[];
  unitsSaved: number;      // 125,000 units saved from return
  reverseLogisticsReduction: number; // 42%
}

// ── Green Credits ──────────────────────────────────────────────────────────────

export type CustomerAction =
  | 'local_pickup'       // customer picks up instead of courier
  | 'second_life_buy'    // buys a second-hand item
  | 'return_intercept'   // accepts cashback/keep instead of courier return
  | 'fitiq_guided'       // followed FitIQ recommendation (already in use)
  | 'donate'             // chose donation route
  | 'recycle';           // chose recycling route

export interface GreenCreditsBreakdown {
  baseCredits: number;          // floor from action type
  mrpBonus: number;             // scaled from item MRP
  distanceBonus: number;        // rewarded for shorter logistics distance
  gradeBonus: number;           // A+ gives more than B
  actionMultiplier: number;     // e.g. local_pickup = 1.5x, second_life_buy = 2x
  totalCredits: number;         // final integer, Math.round of the above
  co2SavedKg: number;           // estimated CO2 avoided
  redemptionValue: number;      // ₹ equivalent (1 credit = ₹0.50)
}

export interface GreenCreditsRedemption {
  type: 'status_badge' | 'early_access' | 'service_priority' | 'seller_invite' | 'vip_experience';
  tierName: string;
  label: string;
  creditsRequired: number;
  perks: string[];
  isUnlocked: boolean;
}

// ── Health Card ────────────────────────────────────────────────────────────────

export type ConditionGrade = 'A+' | 'A' | 'B' | 'C';

export interface DefectReport {
  zone: string;        // e.g. "Right outer midsole"
  severity: 'cosmetic' | 'minor' | 'moderate';
  description: string; // e.g. "Surface scuff, ~2cm, no structural impact"
}

export interface ProductHealthCard {
  listingId: string;
  conditionGrade: ConditionGrade;
  conditionLabel: string;        // e.g. "Mint — Like New"
  defects: DefectReport[];
  verificationHash: string;      // mock SHA-256, 64 hex chars
  gradedAt: string;              // ISO date string
  gradedBy: string;              // e.g. "Amazon Nova AI Vision v1"
  originalPurchaseDate: string;  // ISO date string
  returnWindowStatus: 'active' | 'expired';
  usageDays: number;
  fairMarketPrice: number;       // AI-computed ₹ value for the grade
  originalMrp: number;
  savingsVsNew: number;          // originalMrp - fairMarketPrice
  co2SavedKg: number;
  sustainabilityScore: number;   // 0–100
  greenCreditsOnPurchase: GreenCreditsBreakdown;
}

// ── Locale Listing ─────────────────────────────────────────────────────────────

export interface LocaleListing {
  listingId: string;
  productTitle: string;
  brand: string;
  imageUrl: string;
  size: string;
  color: string;
  distanceKm: number;
  sellerInitials: string;        // e.g. "RK" for avatar
  sellerRating: number;          // 4.2
  sellerTotalSales: number;
  listingPrice: number;
  healthCard: ProductHealthCard;
  category: string;
}

export interface SearchResult {
  productId: string;
  title: string;
  brand: string;
  imageUrl: string;
  mrp: number;
  amazonPrice: number;
  rating: number;
  reviewCount: number;
  isPrime: boolean;
  category: string;
  localeListingId?: string; // if set, a matching LocaleListing exists in LOCALE_LISTINGS
  localePrice?: number;
  localeDistanceKm?: number;
  localeGrade?: ConditionGrade;
}
