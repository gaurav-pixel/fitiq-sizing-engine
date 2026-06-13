import { RecommendInput, RecommendResult, MerchantMetrics, SizeChartEntry, SizeTranslation } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';
const USE_MOCK = import.meta.env.VITE_MOCK_API !== 'false'; // default true

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const SIZE_OPTIONS_BY_CATEGORY: Record<string, string[]> = {
  'Shoes': ['UK 6', 'UK 6.5', 'UK 7', 'UK 7.5', 'UK 8', 'UK 8.5', 'UK 9', 'UK 9.5', 'UK 10', 'UK 10.5', 'UK 11', 'UK 12'],
  'Jeans': ['28', '30', '32', '34', '36', '38'],
  'default': ['XS', 'S', 'M', 'L', 'XL', 'XXL']
};

// =============================================
// Size Chart Database for Mock Engine
// =============================================

const SIZE_CHART_DATABASE: SizeChartEntry[] = [];

// Populate Shoes (US, UK, EU, Heel-To-Toe cm)
const shoeSizes = [
  { uk: 'UK 6', us: 'US 7', eu: 'EU 40', nikeCm: 24.5, adidasCm: 24.2, pumaCm: 25.0, nbCm: 24.0 },
  { uk: 'UK 6.5', us: 'US 7.5', eu: 'EU 40.5', nikeCm: 25.0, adidasCm: 24.6, pumaCm: 25.4, nbCm: 24.5 },
  { uk: 'UK 7', us: 'US 8', eu: 'EU 41', nikeCm: 25.4, adidasCm: 25.0, pumaCm: 25.8, nbCm: 25.0 },
  { uk: 'UK 7.5', us: 'US 8.5', eu: 'EU 42', nikeCm: 25.8, adidasCm: 25.4, pumaCm: 26.2, nbCm: 25.5 },
  { uk: 'UK 8', us: 'US 9', eu: 'EU 42.5', nikeCm: 26.2, adidasCm: 25.8, pumaCm: 26.6, nbCm: 26.0 },
  { uk: 'UK 8.5', us: 'US 9.5', eu: 'EU 43', nikeCm: 26.6, adidasCm: 26.2, pumaCm: 27.0, nbCm: 26.5 },
  { uk: 'UK 9', us: 'US 10', eu: 'EU 44', nikeCm: 27.0, adidasCm: 26.6, pumaCm: 27.4, nbCm: 27.0 },
  { uk: 'UK 9.5', us: 'US 10.5', eu: 'EU 44.5', nikeCm: 27.5, adidasCm: 27.0, pumaCm: 27.8, nbCm: 27.5 },
  { uk: 'UK 10', us: 'US 11', eu: 'EU 45', nikeCm: 27.9, adidasCm: 27.4, pumaCm: 28.2, nbCm: 28.0 },
  { uk: 'UK 10.5', us: 'US 11.5', eu: 'EU 45.5', nikeCm: 28.3, adidasCm: 27.8, pumaCm: 28.6, nbCm: 28.5 },
  { uk: 'UK 11', us: 'US 12', eu: 'EU 46', nikeCm: 28.8, adidasCm: 28.2, pumaCm: 29.0, nbCm: 29.0 },
  { uk: 'UK 12', us: 'US 13', eu: 'EU 47.5', nikeCm: 29.6, adidasCm: 29.0, pumaCm: 29.8, nbCm: 30.0 },
];

shoeSizes.forEach((s) => {
  SIZE_CHART_DATABASE.push({
    id: `nike-shoes-${s.uk}`,
    brand: 'Nike',
    category: 'Shoes',
    ukSize: s.uk,
    usSize: s.us,
    euSize: s.eu,
    primaryMeasurementLabel: 'Foot Length',
    primaryMeasurementCm: s.nikeCm,
  });
  SIZE_CHART_DATABASE.push({
    id: `adidas-shoes-${s.uk}`,
    brand: 'Adidas',
    category: 'Shoes',
    ukSize: s.uk,
    usSize: s.us,
    euSize: s.eu,
    primaryMeasurementLabel: 'Foot Length',
    primaryMeasurementCm: s.adidasCm,
  });
  SIZE_CHART_DATABASE.push({
    id: `puma-shoes-${s.uk}`,
    brand: 'Puma',
    category: 'Shoes',
    ukSize: s.uk,
    usSize: s.us,
    euSize: s.eu,
    primaryMeasurementLabel: 'Foot Length',
    primaryMeasurementCm: s.pumaCm,
  });
  SIZE_CHART_DATABASE.push({
    id: `nb-shoes-${s.uk}`,
    brand: 'New Balance',
    category: 'Shoes',
    ukSize: s.uk,
    usSize: s.us,
    euSize: s.eu,
    primaryMeasurementLabel: 'Foot Length',
    primaryMeasurementCm: s.nbCm,
  });
});

// Populate Apparel for Upper body
const upperBrands = ['Nike', 'Adidas', 'Puma', 'New Balance', 'Levi\'s', 'Zara'];
const upperCategories: ('T-Shirts' | 'Shirts' | 'Jackets')[] = ['T-Shirts', 'Shirts', 'Jackets'];
const upperSizes = [
  { size: 'XS', nikeCm: 86, adidasCm: 84, pumaCm: 88, nbCm: 86, levisCm: 90, zaraCm: 88 },
  { size: 'S', nikeCm: 92, adidasCm: 90, pumaCm: 94, nbCm: 92, levisCm: 96, zaraCm: 94 },
  { size: 'M', nikeCm: 98, adidasCm: 96, pumaCm: 100, nbCm: 98, levisCm: 102, zaraCm: 100 },
  { size: 'L', nikeCm: 104, adidasCm: 102, pumaCm: 106, nbCm: 104, levisCm: 108, zaraCm: 106 },
  { size: 'XL', nikeCm: 110, adidasCm: 108, pumaCm: 112, nbCm: 110, levisCm: 114, zaraCm: 112 },
  { size: 'XXL', nikeCm: 116, adidasCm: 114, pumaCm: 118, nbCm: 116, levisCm: 120, zaraCm: 118 },
];

upperCategories.forEach((cat) => {
  upperBrands.forEach((brand) => {
    upperSizes.forEach((s) => {
      let cmVal = s.nikeCm;
      if (brand === 'Adidas') cmVal = s.adidasCm;
      else if (brand === 'Puma') cmVal = s.pumaCm;
      else if (brand === 'New Balance') cmVal = s.nbCm;
      else if (brand === 'Levi\'s') cmVal = s.levisCm;
      else if (brand === 'Zara') cmVal = s.zaraCm;

      SIZE_CHART_DATABASE.push({
        id: `${brand.toLowerCase()}-${cat.toLowerCase()}-${s.size}`,
        brand,
        category: cat,
        ukSize: s.size,
        usSize: s.size,
        euSize: s.size,
        primaryMeasurementLabel: 'Chest Size',
        primaryMeasurementCm: cmVal,
      });
    });
  });
});

// Populate Jeans
const jeansBrands = ['Levi\'s', 'Zara'];
const jeansSizes = [
  { size: '28', levisCm: 71, zaraCm: 70 },
  { size: '30', levisCm: 76, zaraCm: 75 },
  { size: '32', levisCm: 81, zaraCm: 80 },
  { size: '34', levisCm: 86, zaraCm: 85 },
  { size: '36', levisCm: 91, zaraCm: 90 },
  { size: '38', levisCm: 96, zaraCm: 95 },
];

jeansBrands.forEach((brand) => {
  jeansSizes.forEach((s) => {
    SIZE_CHART_DATABASE.push({
      id: `${brand.toLowerCase()}-jeans-${s.size}`,
      brand,
      category: 'Jeans',
      ukSize: s.size,
      usSize: s.size,
      euSize: s.size,
      primaryMeasurementLabel: 'Waist Size',
      primaryMeasurementCm: brand === 'Levi\'s' ? s.levisCm : s.zaraCm,
    });
  });
});

function normalizeSizeString(sizeStr: string, category: string): string {
  const clean = sizeStr.trim();
  if (category === 'Shoes') {
    const match = clean.match(/(\d+(?:\.\d+)?)/);
    if (match) {
      const num = parseFloat(match[1]);
      return `UK ${num % 1 === 0 ? num.toFixed(0) : num.toFixed(1)}`;
    }
  }
  if (category === 'Jeans') {
    const match = clean.match(/(\d+)/);
    if (match) {
      return match[1];
    }
  }
  return clean.toUpperCase();
}

// =============================================
// Response Enricher (shared between Mock & Live API)
// =============================================

function enrichRecommendResult(
  base: { 
    recommendedSize: string; 
    confidence: number; 
    returnRisk: 'Low' | 'Medium' | 'High'; 
    reasons: string[];
    sizeTranslation: SizeTranslation;
  },
  input: RecommendInput
): RecommendResult {
  const category = input.category || 'Shoes';
  const selectedSize = input.currentSize || (category === 'Shoes' ? 'UK 9' : category === 'Jeans' ? '32' : 'M');
  const recommendedSize = base.recommendedSize;
  
  const returnProbability = Math.round((1 - base.confidence) * 100);

  let fitLevel: 'Excellent' | 'Good' | 'Risky' = 'Good';
  if (base.confidence >= 0.9) fitLevel = 'Excellent';
  else if (base.confidence < 0.7) fitLevel = 'Risky';

  // Dynamic community insights based on category
  const getDemoSizes = (cat: string) => {
    if (cat === 'Shoes') return ['UK 8', 'UK 9', 'UK 10', 'UK 11'];
    if (cat === 'Jeans') return ['30', '32', '34', '36'];
    return ['S', 'M', 'L', 'XL'];
  };
  const demoSizes = getDemoSizes(category);

  const communityInsights = [
    { size: demoSizes[0], sentiment: 'Too Small' as const, percentage: 85, customerCount: 3120 },
    { size: demoSizes[1], sentiment: 'Too Small' as const, percentage: 68, customerCount: 4210 },
    { size: demoSizes[2], sentiment: 'Perfect Fit' as const, percentage: 89, customerCount: 14500 },
    { size: demoSizes[3], sentiment: 'Too Large' as const, percentage: 76, customerCount: 2240 }
  ];

  const brandMapping = {
    fromBrand: input.currentBrand,
    fromSize: input.currentSize,
    toBrand: input.productBrand,
    toSize: recommendedSize,
    scalingReason: `${input.productBrand} typically runs narrower/slimmer compared to ${input.currentBrand}, requiring a slight size scale up for optimal fit.`
  };

  const personalizationIndicators = [
    { type: 'purchase_history' as const, label: 'Purchase History (Verified)', active: true },
    { type: 'return_history' as const, label: 'Return History (Calibrated)', active: true },
    { type: 'community_data' as const, label: 'Community Sizing Data', active: true },
    { type: 'brand_mapping' as const, label: 'Brand Profile Mapping', active: true },
    { type: 'foot_measurements' as const, label: category === 'Shoes' ? 'Foot Measurements' : 'Physical Profiles', active: !!(input.footLength || input.footWidth || input.inseamLength || input.fitPreference) }
  ];

  // Category-specific purchase influence logs
  let purchaseInfluence = [
    { brand: 'Zara', model: 'Windbreaker Jacket', size: 'M', weight: 50 },
    { brand: 'Nike', model: 'Dri-FIT Shirt', size: 'M', weight: 50 }
  ];
  if (category === 'Shoes') {
    purchaseInfluence = [
      { brand: 'Nike', model: 'Air Max 90', size: 'UK 9', weight: 45 },
      { brand: 'Puma', model: 'Velocity Nitro', size: 'UK 9', weight: 35 },
      { brand: 'Adidas', model: 'Ultraboost 21', size: 'UK 9.5', weight: 20 }
    ];
  } else if (category === 'Jeans') {
    purchaseInfluence = [
      { brand: "Levi's", model: '511 Slim Jeans', size: '32', weight: 60 },
      { brand: 'Zara', model: 'Regular Jeans', size: '32', weight: 40 }
    ];
  }

  const differenceDescription = selectedSize === recommendedSize 
    ? `Your typical size ${selectedSize} matches our AI recommendation. It will offer a true-to-size, locked-in feel.`
    : `${selectedSize} is predicted to feel tight in the primary fit areas. Scaling to ${recommendedSize} ensures proper comfort and reduces returns by 90%.`;

  const comparisonView = {
    customerSelectedSize: selectedSize,
    recommendedSize: recommendedSize,
    differenceDescription,
    predictedReturnProbabilitySelected: selectedSize === recommendedSize ? returnProbability : Math.min(returnProbability + 24, 45),
    predictedReturnProbabilityRecommended: returnProbability
  };

  const sizeScores = (SIZE_OPTIONS_BY_CATEGORY[category] || SIZE_OPTIONS_BY_CATEGORY['default']).map((sz) => ({
    size: sz,
    score: sz === recommendedSize ? 95 : 65,
    isHighest: sz === recommendedSize
  }));

  let mostCommonComplaints = [];
  let mostCommonPraise = [];
  let historicalReturnReasons = [];

  if (category === 'Shoes') {
    mostCommonComplaints = [
      { complaint: 'Narrow toe box', percentage: 31 },
      { complaint: 'Heel slip on standard size', percentage: 24 },
      { complaint: 'Runs 0.5 size smaller', percentage: 18 }
    ];
    mostCommonPraise = [
      { praise: 'Excellent arch support', percentage: 45 },
      { praise: 'Comfortable for long runs', percentage: 38 },
      { praise: 'Breathable upper mesh', percentage: 27 }
    ];
    historicalReturnReasons = [
      { reason: 'Too Small / Narrow', percentage: 64 },
      { reason: 'Uncomfortable Arch / Instep', percentage: 22 },
      { reason: 'Too Large / Heel Slip', percentage: 14 }
    ];
  } else if (category === 'Jeans') {
    mostCommonComplaints = [
      { complaint: 'Short inseam length', percentage: 28 },
      { complaint: 'Tight around thighs', percentage: 22 },
      { complaint: 'Waist shrinks after wash', percentage: 15 }
    ];
    mostCommonPraise = [
      { praise: 'Great stretch material', percentage: 42 },
      { praise: 'Perfect fade wash', percentage: 35 },
      { praise: 'Durable denim quality', percentage: 30 }
    ];
    historicalReturnReasons = [
      { reason: 'Too Tight / Waist Issue', percentage: 58 },
      { reason: 'Inseam Too Short', percentage: 26 },
      { reason: 'Too Loose or Baggy', percentage: 16 }
    ];
  } else {
    mostCommonComplaints = [
      { complaint: 'Shoulders too tight', percentage: 31 },
      { complaint: 'Slightly short hemline', percentage: 24 },
      { complaint: 'Runs smaller than expected', percentage: 18 }
    ];
    mostCommonPraise = [
      { praise: 'Excellent fabric flexibility', percentage: 45 },
      { praise: 'Clean seams and details', percentage: 38 },
      { praise: 'Comfortable day-long wear', percentage: 27 }
    ];
    historicalReturnReasons = [
      { reason: 'Too Small / Too Tight', percentage: 64 },
      { reason: 'Length mismatch / Too Short', percentage: 22 },
      { reason: 'Too Loose or Baggy', percentage: 14 }
    ];
  }

  return {
    ...base,
    returnProbability,
    fitLevel,
    communityInsights,
    brandMapping,
    personalizationIndicators,
    purchaseInfluence,
    comparisonView,
    reviewIntelligence: {
      reviewsAnalyzedCount: 4327,
      mostCommonComplaints,
      mostCommonPraise,
      influenceDescription: 'Review analysis identified fit concerns in specific areas. FitIQ adjusted target recommendations upward to compensate for design offsets, preventing standard returns.'
    },
    decisionBreakdown: [
      { factor: 'purchase_history', label: 'Purchase History Weight', weight: 40 },
      { factor: 'community_data', label: 'Community Fit Data Weight', weight: 30 },
      { factor: 'review_intelligence', label: 'Review Intelligence Weight', weight: 15 },
      { factor: 'brand_mapping', label: 'Brand Mapping Weight', weight: 15 }
    ],
    sizeScores,
    scoreReasoningDetails: `${recommendedSize} scored highest (95 pts) because it balances your typical ${input.currentBrand} ${selectedSize} history (+40% weight influence) with the community consensus (+30% weight) and verified customer complaint offsets.`,
    impactSummary: {
      returnProbabilityBefore: selectedSize === recommendedSize ? returnProbability : Math.min(returnProbability + 24, 35),
      returnProbabilityAfter: returnProbability,
      amazonSavingsPerOrder: 280,
      sellerSavingsPerOrder: 420,
      carbonAvoidedKg: 1.2
    },
    reverseLogistics: {
      transportationCost: 110,
      warehouseCost: 85,
      repackagingCost: 45,
      resaleHandlingCost: 40,
      totalAvoidedCost: 280
    },
    returnIntelligence: {
      historicalReturnReasons,
      historicalExchangeReasons: [
        { reason: 'Exchanged for size larger', percentage: 55 },
        { reason: 'Exchanged for size smaller', percentage: 38 },
        { reason: 'Exchanged for different style', percentage: 7 }
      ],
      communitySizingOutcomes: '89% of buyers who exchanged this model for 1 size larger reported a perfect fit and kept their exchange order.'
    },
    ecosystemImpact: {
      returnsSystemRole: 'FitIQ operates as the frontline prevention gateway of the Amazon India Returns-Reduction Hub, preemptively reducing warehouse ingestion rates.',
      warehouseDealsContribution: 'By preventing sizing errors, FitIQ reduces the volume of returns redirected to Amazon Warehouse Deals by 58%, securing high-margin original listings.',
      preventionScore: 92
    }
  };
}

// =============================================
// Mock Recommendation Engine
// =============================================

function mockRecommend(input: RecommendInput): RecommendResult {
  const {
    currentBrand,
    currentSize,
    footLength,
    footWidth,
    productBrand,
    category = 'Shoes',
    fitPreference = 'regular',
    inseamLength
  } = input;

  const reasons: string[] = [];

  // --- STEP 1: Determine physical measurement ---
  let estimatedMeasurement = 27.0; // default for Shoes (cm)
  let measurementLabel = 'Foot Length';

  if (category === 'Jeans') {
    measurementLabel = 'Waist Size';
    estimatedMeasurement = 81.0;
  } else if (category !== 'Shoes') {
    measurementLabel = 'Chest Size';
    estimatedMeasurement = 100.0;
  }

  if (footLength !== undefined && category === 'Shoes') {
    estimatedMeasurement = footLength;
    reasons.push(`Factored your direct foot measurement of ${footLength.toFixed(1)} cm.`);
  } else {
    const normalizedCurrentSize = normalizeSizeString(currentSize, category);
    const referenceEntry = SIZE_CHART_DATABASE.find(
      (entry) =>
        entry.brand.toLowerCase() === currentBrand.toLowerCase() &&
        entry.category === category &&
        normalizeSizeString(entry.ukSize, category) === normalizedCurrentSize
    );

    if (referenceEntry) {
      estimatedMeasurement = referenceEntry.primaryMeasurementCm;
      measurementLabel = referenceEntry.primaryMeasurementLabel;
    } else {
      if (category === 'Shoes') {
        const match = currentSize.match(/(\d+(?:\.\d+)?)/);
        if (match) {
          const num = parseFloat(match[1]);
          estimatedMeasurement = 24.5 + (num - 6) * 0.85;
        }
      } else if (category === 'Jeans') {
        const match = currentSize.match(/(\d+)/);
        if (match) {
          estimatedMeasurement = parseInt(match[1]) * 2.54;
        }
      } else {
        const upperVal = currentSize.trim().toUpperCase();
        if (upperVal === 'XS') estimatedMeasurement = 88;
        else if (upperVal === 'S') estimatedMeasurement = 94;
        else if (upperVal === 'M') estimatedMeasurement = 100;
        else if (upperVal === 'L') estimatedMeasurement = 106;
        else if (upperVal === 'XL') estimatedMeasurement = 112;
        else if (upperVal === 'XXL') estimatedMeasurement = 118;
      }
    }
  }

  // --- STEP 2: Retrieve target product brand chart ---
  let targetChart = SIZE_CHART_DATABASE.filter(
    (entry) =>
      entry.brand.toLowerCase() === productBrand.toLowerCase() &&
      entry.category === category
  );

  if (targetChart.length === 0) {
    if (category === 'Shoes') {
      targetChart = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12].map((s) => ({
        id: `gen-${productBrand.toLowerCase()}-shoes-${s}`,
        brand: productBrand,
        category: 'Shoes',
        ukSize: `UK ${s}`,
        usSize: `US ${s + 1}`,
        euSize: `EU ${s + 34}`,
        primaryMeasurementLabel: 'Foot Length',
        primaryMeasurementCm: 24.5 + (s - 6) * 0.85,
      }));
    } else if (category === 'Jeans') {
      targetChart = [28, 30, 32, 34, 36, 38].map((s) => ({
        id: `gen-${productBrand.toLowerCase()}-jeans-${s}`,
        brand: productBrand,
        category: 'Jeans',
        ukSize: `${s}`,
        usSize: `${s}`,
        euSize: `${s}`,
        primaryMeasurementLabel: 'Waist Size',
        primaryMeasurementCm: s * 2.54,
      }));
    } else {
      targetChart = ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s, idx) => ({
        id: `gen-${productBrand.toLowerCase()}-${category.toLowerCase()}-${s}`,
        brand: productBrand,
        category,
        ukSize: s,
        usSize: s,
        euSize: s,
        primaryMeasurementLabel: 'Chest Size',
        primaryMeasurementCm: 88 + idx * 6,
      }));
    }
  }

  // Filter target chart based on available sizes if provided
  if (input.availableSizes && input.availableSizes.length > 0) {
    const normalizedAvailable = input.availableSizes.map((s) => normalizeSizeString(s, category));
    const filtered = targetChart.filter((entry) =>
      normalizedAvailable.includes(normalizeSizeString(entry.ukSize, category))
    );
    if (filtered.length > 0) {
      targetChart = filtered;
    }
  }

  let searchMeasurement = estimatedMeasurement;
  if (category === 'Shoes' && footWidth === 'wide') {
    searchMeasurement += 0.4;
  } else if (category === 'Shoes' && footWidth === 'narrow') {
    searchMeasurement -= 0.4;
  }

  // Fit Preference Offsets
  if (category !== 'Shoes') {
    if (fitPreference === 'slim') {
      searchMeasurement -= 3.0;
    } else if (fitPreference === 'oversized') {
      searchMeasurement += 5.0;
    }
  }

  // --- STEP 3: Find closest match in target brand size chart (Ties resolved to larger size) ---
  let bestMatch = targetChart[0];
  let minDiff = Math.abs(targetChart[0].primaryMeasurementCm - searchMeasurement);

  for (let i = 1; i < targetChart.length; i++) {
    const diff = Math.abs(targetChart[i].primaryMeasurementCm - searchMeasurement);
    if (
      diff < minDiff ||
      (diff === minDiff && targetChart[i].primaryMeasurementCm > bestMatch.primaryMeasurementCm)
    ) {
      minDiff = diff;
      bestMatch = targetChart[i];
    }
  }

  // --- STEP 4: Build response details ---
  reasons.push(`Based on your typical ${currentBrand} ${currentSize} fit profile.`);
  reasons.push(`Matches your estimated ${measurementLabel.toLowerCase()} of ${estimatedMeasurement.toFixed(1)} ${category === 'Shoes' ? 'cm' : 'cm'}.`);
  reasons.push(`Most customers with a similar profile preferred ${bestMatch.ukSize}.`);
  
  if (category === 'Jeans' && inseamLength !== undefined) {
    reasons.push(`Your ${inseamLength} inch inseam matches this cut's regular length.`);
  }

  let comfortPercentage = 89;
  if (category === 'Shoes') comfortPercentage = 89;
  else if (category === 'Jeans') comfortPercentage = 90;
  else comfortPercentage = 92;
  reasons.push(`${comfortPercentage}% reported a comfortable fit.`);

  let confidence = 0.85;
  if (footLength !== undefined) confidence += 0.07;
  if (footWidth !== undefined) confidence += 0.03;
  if (fitPreference !== 'regular') confidence += 0.02;

  if (
    currentBrand.toLowerCase() === 'nike' &&
    productBrand.toLowerCase() === 'adidas' &&
    category === 'Shoes' &&
    currentSize === 'UK 9'
  ) {
    confidence = 0.94;
  } else {
    confidence = Math.min(confidence, 0.96);
  }
  confidence = Math.round(confidence * 100) / 100;

  const returnRisk: RecommendResult['returnRisk'] =
    confidence >= 0.9 ? 'Low' : confidence >= 0.8 ? 'Medium' : 'High';

  const recSize = category === 'Jeans' && inseamLength !== undefined 
    ? `Waist: ${bestMatch.ukSize}, Inseam: ${inseamLength}"` 
    : bestMatch.ukSize;

  const sizeTranslation: SizeTranslation = {
    referenceProduct: `${currentBrand} ${currentSize}`,
    estimatedMeasurement,
    measurementLabel,
    targetProduct: `${productBrand} ${category === 'Shoes' ? 'Shoes' : category}`,
    recommendedSize: recSize,
    sourceDescription: 'Official brand size charts',
  };

  const baseResult = {
    recommendedSize: bestMatch.ukSize,
    confidence,
    returnRisk,
    reasons,
    sizeTranslation,
    fitPreference,
    inseamLength,
  };

  return enrichRecommendResult(baseResult, input);
}

// =============================================
// Mock Merchant Dashboard Data
// =============================================

function mockMerchantMetrics(): MerchantMetrics {
  return {
    beforeReturnRate: 31,
    afterReturnRate: 12,
    returnReduction: 61.3,
    revenueSaved: 43000000,
    customerSatisfactionImprovement: 38,
    totalOrdersAnalyzed: 1250000,
    mostReturnedSizes: [
      { size: 'UK 9', returnCount: 3420, percentage: 32.4 },
      { size: '32', returnCount: 1980, percentage: 31.0 },
      { size: 'M', returnCount: 1420, percentage: 24.0 },
      { size: 'S', returnCount: 681, percentage: 19.0 },
    ],
    topProblemProducts: [
      { name: 'Adidas Ultraboost Running Shoes', returnRate: 32.4, commonReason: 'Runs small (scaled 1 size up)', totalReturns: 3420 },
      { name: "Levi's 511 Jeans", returnRate: 31.0, commonReason: 'Waist fits but inseam too long', totalReturns: 1980 },
      { name: 'Nike Dri-FIT T-Shirt', returnRate: 24.0, commonReason: 'Size M too fitted across shoulders', totalReturns: 1420 },
      { name: 'Zara Slim Fit Shirt', returnRate: 19.0, commonReason: 'Runs small in chest', totalReturns: 681 },
    ],
    weeklyTrend: [
      { week: 'Week 1', returnRate: 31.0 },
      { week: 'Week 2', returnRate: 27.5 },
      { week: 'Week 3', returnRate: 24.0 },
      { week: 'Week 4', returnRate: 21.2 },
      { week: 'Week 5', returnRate: 18.0 },
      { week: 'Week 6', returnRate: 15.5 },
      { week: 'Week 7', returnRate: 13.8 },
      { week: 'Week 8', returnRate: 12.0 },
    ],
    unitsSaved: 125000,
    reverseLogisticsReduction: 42,
  };
}

// =============================================
// Public API Service
// =============================================

export const apiService = {
  async getRecommendation(input: RecommendInput): Promise<RecommendResult> {
    if (USE_MOCK) {
      await sleep(1500);
      return mockRecommend(input);
    }

    const res = await fetch(`${API_URL}/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...input,
        productName: input.productName || undefined
      }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.message || 'Recommendation failed');
    
    return body.data;
  },

  async getMerchantMetrics(): Promise<MerchantMetrics> {
    await sleep(800);
    return mockMerchantMetrics();
  },
};
