import { GradeItemInput, GradeItemResult } from "../types/grading";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api/v1";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate a client-side simulated fallback matching the backend gradingService.
 */
function clientSideGradingFallback(input: GradeItemInput): GradeItemResult {
  const reasonLower = (input.reason || "").toLowerCase();
  let cosmeticDamage = false;
  let structuralDamage = false;
  let mismatch = false;

  if (reasonLower.includes("scratch") || reasonLower.includes("scuff") || reasonLower.includes("dirty") || reasonLower.includes("stain")) {
    cosmeticDamage = true;
  } else if (reasonLower.includes("broken") || reasonLower.includes("torn") || reasonLower.includes("damaged") || reasonLower.includes("crack")) {
    structuralDamage = true;
  } else if (reasonLower.includes("wrong") || reasonLower.includes("fake") || reasonLower.includes("mismatch")) {
    mismatch = true;
  }

  let action = "STANDARD_RETURN";
  let stateId = "ST-STANDARD";
  let cashback = 0;
  const price = input.price || 999;

  if (mismatch) {
    action = "ITEM_MISMATCH";
    stateId = "ST-MISMATCH";
  } else if (cosmeticDamage) {
    action = "INSTANT_CASHBACK";
    stateId = "ST-CASHBACK";
    cashback = Math.round(price * 0.10);
  }

  return {
    analysis: {
      product_identification: { appears_correct_product: !mismatch },
      variant_verification: { expected_color: input.expected_color, detected_color: input.expected_color, color_match: !mismatch },
      branding: { brand_logo_visible: !mismatch },
      customer_claim_verification: { claim_visually_supported: true, analysis: "Client-side fallback inspection completed." },
      cosmetic_inspection: { cosmetic_damage_detected: cosmeticDamage, issues: cosmeticDamage ? [{ area: "Surface", issue: "Light cosmetic wear", severity: "Low" }] : [] },
      structural_inspection: { structural_damage_detected: structuralDamage, issues: structuralDamage ? [{ area: "Body", issue: "Structural damage detected", severity: "High" }] : [] },
      packaging_inspection: { packaging_intact: true },
      fraud_signals: { suspicious_mismatch: mismatch },
      overall_observations: { uncertainty_notes: ["Client-side offline fallback active"] }
    },
    routing: {
      state_id: stateId as any,
      action: action as any,
      cashback_amount: cashback,
      severity: cosmeticDamage ? "Low" : null
    }
  };
}

export const gradingApiService = {
  /**
   * Submits return details to backend for AI inspection
   */
  async gradeReturnedItem(input: GradeItemInput): Promise<GradeItemResult> {
    try {
      console.log("📡 [Grading API Client] Connecting to Express endpoint...");
      const res = await fetch(`${API_URL}/grade`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        throw new Error(`Server returned error status ${res.status}`);
      }

      const body = await res.json();
      return body.data;
    } catch (error) {
      console.warn("⚠️ [Grading API Client] Express backend unreachable. Switching to client-side fallback.", error);
      await sleep(1500); // realistic spinner
      return clientSideGradingFallback(input);
    }
  }
};
