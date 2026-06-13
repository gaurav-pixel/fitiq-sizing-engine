import { db } from '../config/database';
import { SizingRecommendation, OrderItem } from '../models/recommendation';

export class RecommendationRepository {
  async saveRecommendation(rec: Omit<SizingRecommendation, 'id' | 'createdAt'>): Promise<SizingRecommendation> {
    const query = `
      INSERT INTO sizing_recommendations (
        user_id, product_id, session_id,
        input_height_cm, input_weight_kg,
        input_chest_cm, input_waist_cm, input_hips_cm,
        input_preferred_fit, recommended_size, confidence_score, algorithm_version
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `;
    const params = [
      rec.userId || null,
      rec.productId,
      rec.sessionId,
      rec.inputHeightCm || null,
      rec.inputWeightKg || null,
      rec.inputChestCm || null,
      rec.inputWaistCm || null,
      rec.inputHipsCm || null,
      rec.inputPreferredFit || null,
      rec.recommendedSize,
      rec.confidenceScore,
      rec.algorithmVersion,
    ];

    const res = await db.query(query, params);
    return this.mapRowToRecommendation(res.rows[0]);
  }

  async getReturnAnalytics(): Promise<{ totalReturns: number; totalOrders: number; rate: number }> {
    const res = await db.query(`
      SELECT 
        COUNT(*) FILTER (WHERE is_returned = true) as returned_count,
        COUNT(*) as total_count
      FROM order_items
    `);
    const returned = parseInt(res.rows[0].returned_count || '0', 10);
    const total = parseInt(res.rows[0].total_count || '0', 10);
    return {
      totalReturns: returned,
      totalOrders: total,
      rate: total > 0 ? (returned / total) * 100 : 0,
    };
  }

  async getReturnAnalyticsByProduct(productId: string): Promise<any[]> {
    const res = await db.query(`
      SELECT 
        purchased_size,
        COUNT(*) as total_sold,
        COUNT(*) FILTER (WHERE is_returned = true) as returned_count,
        ROUND((COUNT(*) FILTER (WHERE is_returned = true)::decimal / COUNT(*)) * 100, 2) as return_rate
      FROM order_items
      WHERE product_id = $1
      GROUP BY purchased_size
    `, [productId]);
    return res.rows;
  }

  // Helper mappings
  private mapRowToRecommendation(row: any): SizingRecommendation {
    return {
      id: row.id,
      userId: row.user_id,
      productId: row.product_id,
      sessionId: row.session_id,
      inputHeightCm: row.input_height_cm ? Number(row.input_height_cm) : undefined,
      inputWeightKg: row.input_weight_kg ? Number(row.input_weight_kg) : undefined,
      inputChestCm: row.input_chest_cm ? Number(row.input_chest_cm) : undefined,
      inputWaistCm: row.input_waist_cm ? Number(row.input_waist_cm) : undefined,
      inputHipsCm: row.input_hips_cm ? Number(row.input_hips_cm) : undefined,
      inputPreferredFit: row.input_preferred_fit,
      recommendedSize: row.recommended_size,
      confidenceScore: Number(row.confidence_score),
      algorithmVersion: row.algorithm_version,
      createdAt: new Date(row.created_at),
    };
  }
}
export const recommendationRepository = new RecommendationRepository();
