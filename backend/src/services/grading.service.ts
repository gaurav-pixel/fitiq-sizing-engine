import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
import dotenv from "dotenv";
dotenv.config();

const region = process.env.AWS_REGION || "us-east-1";
const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

const isPlaceholder = !accessKeyId || !secretAccessKey ||
  accessKeyId.startsWith("YOUR_") || secretAccessKey.startsWith("YOUR_");

let bedrockClient: BedrockRuntimeClient | null = null;

if (!isPlaceholder) {
  bedrockClient = new BedrockRuntimeClient({
    region,
    credentials: { accessKeyId: accessKeyId!, secretAccessKey: secretAccessKey! }
  });
}

function getPromptForCategory(category: string): string {
  const cat = category.toLowerCase();
  if (cat.includes("apparel") || cat.includes("footwear") || cat.includes("shoe") || cat.includes("cloth")) {
    return "You are an Amazon returns inspector for Apparel & Footwear.";
  } else if (cat.includes("electronic") || cat.includes("smart")) {
    return "You are an Amazon returns inspector for Electronics.";
  } else {
    return "You are an Amazon returns inspector.";
  }
}

function simulateFallback(reason: string, price: number) {
  const r = reason.toLowerCase();
  let cosmeticDamage = false, structuralDamage = false, mismatch = false;
  if (r.includes("scratch") || r.includes("scuff") || r.includes("dirty") || r.includes("stain")) cosmeticDamage = true;
  else if (r.includes("broken") || r.includes("torn") || r.includes("damaged") || r.includes("crack")) structuralDamage = true;
  else if (r.includes("wrong") || r.includes("fake") || r.includes("mismatch")) mismatch = true;

  let action = "STANDARD_RETURN", stateId = "ST-STANDARD", cashback = 0;
  if (mismatch) { action = "ITEM_MISMATCH"; stateId = "ST-MISMATCH"; }
  else if (cosmeticDamage) { action = "INSTANT_CASHBACK"; stateId = "ST-CASHBACK"; cashback = Math.round(price * 0.10); }

  return {
    analysis: {
      product_identification: { appears_correct_product: !mismatch },
      variant_verification: { expected_color: "", detected_color: "", color_match: !mismatch },
      branding: { brand_logo_visible: !mismatch },
      customer_claim_verification: { claim_visually_supported: true, analysis: "Simulated fallback — no AWS credentials." },
      cosmetic_inspection: { cosmetic_damage_detected: cosmeticDamage, issues: cosmeticDamage ? [{ area: "Surface", issue: "Light cosmetic wear", severity: "Low" }] : [] },
      structural_inspection: { structural_damage_detected: structuralDamage, issues: structuralDamage ? [{ area: "Body", issue: "Structural damage detected", severity: "High" }] : [] },
      packaging_inspection: { packaging_intact: true },
      fraud_signals: { suspicious_mismatch: mismatch },
      overall_observations: { uncertainty_notes: ["Simulated fallback active"] }
    },
    routing: { state_id: stateId as any, action: action as any, cashback_amount: cashback, severity: cosmeticDamage ? "Low" : null }
  };
}

export const gradingService = {
  async gradeReturnedItem(input: {
    product_name: string; category: string; sub_category: string;
    expected_color: string; reason: string; sub_reason?: string;
    customer_notes?: string; price?: number; imageBase64?: string; imageFormat?: string;
  }) {
    const price = input.price || 999;

    if (!bedrockClient) {
      console.warn("⚠️ [Grading Service] No AWS credentials — using simulated fallback.");
      return simulateFallback(input.reason, price);
    }

    const basePrompt = getPromptForCategory(input.category);
    const fullReason = [input.reason, input.sub_reason, input.customer_notes].filter(Boolean).join(" | ");

    const textPrompt = `${basePrompt}

Product: ${input.product_name}
Category: ${input.category} / ${input.sub_category}
Expected color: ${input.expected_color}
Customer reason: ${fullReason}

Inspect the product image and return ONLY valid JSON with this exact structure:
{
  "product_identification": { "appears_correct_product": true },
  "variant_verification": { "expected_color": "${input.expected_color}", "detected_color": "", "color_match": true },
  "branding": { "brand_logo_visible": true },
  "customer_claim_verification": { "claim_visually_supported": true, "analysis": "one sentence" },
  "cosmetic_inspection": { "cosmetic_damage_detected": false, "issues": [] },
  "structural_inspection": { "structural_damage_detected": false, "issues": [] },
  "packaging_inspection": { "packaging_intact": true },
  "fraud_signals": { "suspicious_mismatch": false },
  "overall_observations": { "uncertainty_notes": [] }
}
Each issue in issues array: { "area": "string", "issue": "string", "severity": "Low|Medium|High" }
Return ONLY the JSON object, no markdown, no explanation.`;

    const contentPayload: any[] = [];
    if (input.imageBase64) {
      contentPayload.push({ image: { format: input.imageFormat || "jpeg", source: { bytes: Buffer.from(input.imageBase64, "base64") } } });
    }
    contentPayload.push({ text: textPrompt });

    try {
      const response = await (bedrockClient as any).send(
        new (await import("@aws-sdk/client-bedrock-runtime")).ConverseCommand({
          modelId: "amazon.nova-pro-v1:0",
          messages: [{ role: "user", content: contentPayload }]
        })
      );

      let raw = response.output?.message?.content?.[0]?.text || "";
      raw = raw.replace(/```json|```/gi, "").trim();
      const parsed = JSON.parse(raw);

      const productOk = parsed.product_identification?.appears_correct_product !== false;
      const cosmeticDamage = parsed.cosmetic_inspection?.cosmetic_damage_detected === true;
      const structuralDamage = parsed.structural_inspection?.structural_damage_detected === true;
      const issues = parsed.cosmetic_inspection?.issues || [];

      let action = "STANDARD_RETURN", stateId = "ST-STANDARD", cashback = 0, severity = null as string | null;

      if (!productOk) {
        action = "ITEM_MISMATCH"; stateId = "ST-MISMATCH";
      } else if (structuralDamage) {
        action = "STANDARD_RETURN"; stateId = "ST-STANDARD";
      } else if (cosmeticDamage) {
        action = "INSTANT_CASHBACK"; stateId = "ST-CASHBACK";
        severity = issues.find((i: any) => i.severity === "High") ? "High" : issues.find((i: any) => i.severity === "Medium") ? "Medium" : "Low";
        const multiplier = severity === "High" ? 0.35 : severity === "Medium" ? 0.20 : 0.10;
        cashback = Math.round(price * multiplier);
      }

      return { analysis: parsed, routing: { state_id: stateId as any, action: action as any, cashback_amount: cashback, severity } };
    } catch (err) {
      console.warn("⚠️ [Grading Service] Bedrock call failed, using fallback:", (err as Error).message);
      return simulateFallback(input.reason, price);
    }
  }
};
