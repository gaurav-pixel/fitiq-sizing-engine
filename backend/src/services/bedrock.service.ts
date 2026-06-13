import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import dotenv from "dotenv";

dotenv.config();

const region = process.env.AWS_REGION || "us-east-1";
const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
const modelId = process.env.BEDROCK_MODEL_ID || "anthropic.claude-3-haiku-20240307-v1:0";

// Detect if credentials are placeholders or absent
const hasExplicitCreds = accessKeyId && secretAccessKey;
const isPlaceholder = hasExplicitCreds && (
  accessKeyId.startsWith("YOUR_") || 
  secretAccessKey.startsWith("YOUR_") ||
  accessKeyId.includes("PLACEHOLDER") ||
  secretAccessKey.includes("PLACEHOLDER")
);

let client: BedrockRuntimeClient | null = null;

if (isPlaceholder) {
  console.warn("⚠️ [FitIQ Bedrock Service] AWS credentials contain placeholder values. Running in simulated fallback mode.");
} else if (!accessKeyId && !secretAccessKey) {
  console.warn("⚠️ [FitIQ Bedrock Service] No explicit AWS credentials found in environment. Attempting default credential chain...");
  try {
    client = new BedrockRuntimeClient({ region });
  } catch (err) {
    console.warn("⚠️ [FitIQ Bedrock Service] Failed to initialize Bedrock client with default chain. Running in fallback mode.");
  }
} else {
  try {
    client = new BedrockRuntimeClient({
      region,
      credentials: {
        accessKeyId: accessKeyId!,
        secretAccessKey: secretAccessKey!,
      }
    });
    console.log(`✅ [FitIQ Bedrock Service] Bedrock client successfully initialized for region ${region} using model ${modelId}.`);
  } catch (err) {
    console.warn("⚠️ [FitIQ Bedrock Service] Failed to initialize Bedrock client. Running in fallback mode. Error:", err);
  }
}

/**
 * Retries a promise-returning function with exponential backoff
 */
async function retryWithBackoff<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 1) {
      throw error;
    }
    console.warn(`[FitIQ Bedrock SDK] API call failed. Retrying in ${delay}ms... Error: ${(error as Error).message}`);
    await new Promise((resolve) => setTimeout(resolve, delay));
    return retryWithBackoff(fn, retries - 1, delay * 2);
  }
}

/**
 * Universal model invoker that handles prompt structure differences between Anthropic Claude and Amazon Nova
 */
async function invokeBedrockModel(prompt: string): Promise<string> {
  if (!client) {
    throw new Error("Bedrock runtime client not initialized.");
  }

  const isClaude = modelId.startsWith("anthropic.");
  const isNova = modelId.startsWith("amazon.nova-");

  let payload: any;
  if (isClaude) {
    payload = {
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [{ type: "text", text: prompt }]
        }
      ]
    };
  } else if (isNova) {
    payload = {
      inferenceConfig: { maxNewTokens: 1000 },
      messages: [
        {
          role: "user",
          content: [{ text: prompt }]
        }
      ]
    };
  } else {
    // Standard Titan / Universal structure
    payload = {
      inputText: prompt,
      textGenerationConfig: { maxTokenCount: 1000, temperature: 0.7 }
    };
  }

  const command = new InvokeModelCommand({
    modelId,
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify(payload)
  });

  const response = await retryWithBackoff(() => client!.send(command));
  const responseText = new TextDecoder().decode(response.body);
  const responseBody = JSON.parse(responseText);

  if (isClaude) {
    return responseBody.content?.[0]?.text || "";
  } else if (isNova) {
    return responseBody.output?.message?.content?.[0]?.text || "";
  } else if (responseBody.results?.[0]?.outputText) {
    return responseBody.results[0].outputText;
  } else {
    return responseBody.generation || responseBody.text || responseText;
  }
}

// ============================================================================
// Fallback Generators (Feature 5)
// ============================================================================

export function getLocalExplanationFallback(input: any) {
  const userSize = input.userMeasurements?.referenceSize || "UK 9";
  const userBrand = input.userMeasurements?.referenceBrand || "Nike";
  const recSize = input.recommendedSize || "UK 10";
  const brand = input.brand || "Adidas";
  const footLength = input.userMeasurements?.footLength;
  const category = input.category || "Shoes";

  let explanation = `Based on your typical ${userBrand} ${userSize} purchase history, ${brand} ${recSize} is predicted to offer the most suitable fit.`;
  let rationale = `Sizing charts show structural variances between ${userBrand} and ${brand} in the ${category} category, which this suggestion corrects for.`;
  let summary = `Fits comfortable. Calibrated based on brand profile mappings.`;

  if (category === "Shoes") {
    const lenText = footLength ? ` and an estimated foot length of ${footLength.toFixed(1)} cm` : "";
    explanation = `Based on your previous ${userBrand} ${userSize} purchases${lenText}, ${brand} ${recSize} is the most suitable size.`;
    rationale = `Historical exchange data shows many customers moved from ${userSize} to ${recSize} due to a narrower toe box design in this model.`;
    summary = `Adidas runs slightly narrower. Size up by one half/full size for optimal comfort.`;
  } else if (category === "Jeans") {
    explanation = `Based on your previous ${userBrand} ${userSize} denim orders, size ${recSize} in ${brand} will fit you best.`;
    rationale = `Denim thickness and waist cut measurements imply sizing differences. Choosing ${recSize} avoids common tight waistband returns.`;
    summary = `Aligned with your typical waist and inseam records.`;
  }

  return { explanation, rationale, summary };
}

export function getLocalReviewSummaryFallback(category: string, reviews: string[]) {
  if (category === "Shoes") {
    return {
      mostCommonComplaint: "Runs narrow near toe box",
      recommendation: "Consider sizing up for wider foot profiles.",
      confidence: "High"
    };
  } else if (category === "Jeans") {
    return {
      mostCommonComplaint: "Waist fits but inseam runs slightly short",
      recommendation: "Select your regular waist but consider a longer length.",
      confidence: "Medium"
    };
  } else {
    return {
      mostCommonComplaint: "Runs slightly smaller than expected",
      recommendation: "Select one size larger if you prefer a relaxed fit.",
      confidence: "High"
    };
  }
}

export function getLocalReturnSummaryFallback(category: string, recommendedSize: string, currentSize: string) {
  if (category === "Shoes") {
    return `Most exchanges occur from ${currentSize} to ${recommendedSize}, suggesting this model tends to fit smaller than expected due to its narrow layout.`;
  } else if (category === "Jeans") {
    return `Exchanges are commonly waist-related, suggesting the denim material runs small compared to standard sizing.`;
  } else {
    return `Exchanges are mostly for a size up, implying standard fit runs tight under everyday wear.`;
  }
}

// ============================================================================
// Service Interface Methods
// ============================================================================

export const bedrockService = {
  /**
   * Feature 1: Sizing Recommendation Explanation
   */
  async generateExplanation(input: {
    category: string;
    productName: string;
    brand: string;
    recommendedSize: string;
    confidence: number;
    userMeasurements: {
      referenceBrand: string;
      referenceSize: string;
      footLength?: number;
      footWidth?: string;
      inseamLength?: number;
      fitPreference?: string;
    };
    reviewInsights: string[];
    returnInsights: string;
  }): Promise<{ explanation: string; rationale: string; summary: string }> {
    if (!client) {
      return getLocalExplanationFallback(input);
    }

    const prompt = `You are FitIQ, an Amazon sizing intelligence engine.
Analyze these metrics to generate a friendly, precise size recommendation explanation for a customer:
- Category: ${input.category}
- Product: ${input.productName} by ${input.brand}
- Recommended Size: ${input.recommendedSize}
- Fit Confidence: ${Math.round(input.confidence * 100)}%
- Reference Profile: Brand: ${input.userMeasurements.referenceBrand}, Size: ${input.userMeasurements.referenceSize}${input.userMeasurements.footLength ? `, Foot Length: ${input.userMeasurements.footLength}cm` : ""}${input.userMeasurements.footWidth ? `, Foot Width: ${input.userMeasurements.footWidth}` : ""}
- Sizing Feedback: ${JSON.stringify(input.reviewInsights)}
- Return Summary: ${input.returnInsights}

Respond ONLY with a valid JSON object. Do not wrap in markdown or backticks (e.g. \`\`\`json). The keys must be:
- "explanation": A concise, friendly summary sentence explaining why this size is recommended based on history (e.g. "Based on your Nike UK9 purchases, Adidas UK10 is best...").
- "rationale": Sizing details mentioning toe box, material, waist differences, or exchange stats.
- "summary": A customer-friendly 4-8 word warning/actionable fit summary (e.g. "Consider sizing up for narrow toe boxes").

JSON Object:`;

    try {
      const responseText = await invokeBedrockModel(prompt);
      // Strip markdown code block wrappers if Bedrock added them
      const cleanJson = responseText.replace(/```json|```/gi, "").trim();
      return JSON.parse(cleanJson);
    } catch (err) {
      console.warn("⚠️ Bedrock generateExplanation failed, using local fallback. Error:", (err as Error).message);
      return getLocalExplanationFallback(input);
    }
  },

  /**
   * Feature 2: AI Review Intelligence Summary
   */
  async generateReviewSummary(
    category: string,
    reviews: string[]
  ): Promise<{ mostCommonComplaint: string; recommendation: string; confidence: string }> {
    if (!client || !reviews || reviews.length === 0) {
      return getLocalReviewSummaryFallback(category, reviews);
    }

    const prompt = `Analyze these customer review snippets for fit problems:
${reviews.map((r) => `- "${r}"`).join("\n")}

Respond ONLY with a valid JSON object. Do not wrap in markdown code blocks. The keys must be:
- "mostCommonComplaint": A concise phrase representing the major complaint (e.g. "Runs narrow near toe box").
- "recommendation": A short sizing recommendation (e.g. "Consider sizing up.").
- "confidence": Sizing agreement confidence (e.g. "High", "Medium", or "Low").

JSON Object:`;

    try {
      const responseText = await invokeBedrockModel(prompt);
      const cleanJson = responseText.replace(/```json|```/gi, "").trim();
      return JSON.parse(cleanJson);
    } catch (err) {
      console.warn("⚠️ Bedrock generateReviewSummary failed, using local fallback. Error:", (err as Error).message);
      return getLocalReviewSummaryFallback(category, reviews);
    }
  },

  /**
   * Feature 3: AI Return Intelligence Summary
   */
  async generateReturnSummary(
    category: string,
    recommendedSize: string,
    currentSize: string,
    returnPatterns: string
  ): Promise<string> {
    if (!client) {
      return getLocalReturnSummaryFallback(category, recommendedSize, currentSize);
    }

    const prompt = `Analyze these exchange/return logs for an item in the category "${category}":
${returnPatterns}

Recommended size is "${recommendedSize}". User's reference size was "${currentSize}".
Write a single customer-friendly sentence explaining this pattern and what it suggests about the product fit. (e.g., "Most exchanges occur from UK9 to UK10, suggesting this model tends to fit smaller than expected.")

Response (sentence only, no headers, no quotes):`;

    try {
      const responseText = await invokeBedrockModel(prompt);
      return responseText.replace(/["']/g, "").trim();
    } catch (err) {
      console.warn("⚠️ Bedrock generateReturnSummary failed, using local fallback. Error:", (err as Error).message);
      return getLocalReturnSummaryFallback(category, recommendedSize, currentSize);
    }
  }
};
