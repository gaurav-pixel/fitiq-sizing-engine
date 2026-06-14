export interface GradeItemInput {
  imageBase64?: string; // Raw base64 string without data-url prefix
  imageFormat?: string; // "jpeg" | "png" | "webp" | "gif"
  product_name: string;
  category: string;
  sub_category: string;
  expected_color: string;
  reason: string;
  sub_reason?: string;
  customer_notes?: string;
  price?: number;
  size?: string;
  brand?: string;
  imageUrl?: string; // Kept for frontend rendering reference
}

export interface InspectionIssue {
  area: string;
  issue: string;
  severity: "Low" | "Medium" | "High";
}

export interface InspectionAnalysis {
  product_identification: {
    appears_correct_product: boolean;
  };
  variant_verification: {
    expected_color: string;
    detected_color: string;
    color_match: boolean;
  };
  branding: {
    brand_logo_visible: boolean;
  };
  customer_claim_verification: {
    claim_visually_supported: boolean;
    analysis: string;
  };
  cosmetic_inspection: {
    cosmetic_damage_detected: boolean;
    issues: InspectionIssue[];
  };
  structural_inspection: {
    structural_damage_detected: boolean;
    issues: InspectionIssue[];
  };
  packaging_inspection: {
    packaging_intact: boolean;
  };
  fraud_signals: {
    suspicious_mismatch: boolean;
  };
  overall_observations: {
    uncertainty_notes: string[];
  };
}

export interface RoutingDecision {
  state_id: "ST-STANDARD" | "ST-CASHBACK" | "ST-MISMATCH";
  action: "STANDARD_RETURN" | "INSTANT_CASHBACK" | "ITEM_MISMATCH";
  cashback_amount: number;
  severity: string | null;
}

export interface GradeItemResult {
  analysis: InspectionAnalysis;
  routing: RoutingDecision;
}
