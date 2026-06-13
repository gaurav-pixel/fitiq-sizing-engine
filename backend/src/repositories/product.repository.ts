import { db } from '../config/database';
import { Product, ProductSize, ProductMeasurement } from '../models/product';

export class ProductRepository {
  async findById(id: string): Promise<Product | null> {
    const res = await db.query('SELECT * FROM products WHERE id = $1', [id]);
    return res.rows[0] ? this.mapRowToProduct(res.rows[0]) : null;
  }

  async findBySku(sku: string): Promise<Product | null> {
    const res = await db.query('SELECT * FROM products WHERE sku = $1', [sku]);
    return res.rows[0] ? this.mapRowToProduct(res.rows[0]) : null;
  }

  async findSizesByProductId(productId: string): Promise<ProductSize[]> {
    const res = await db.query('SELECT * FROM product_sizes WHERE product_id = $1', [productId]);
    return res.rows.map(this.mapRowToProductSize);
  }

  async findMeasurementsBySizeId(sizeId: string): Promise<ProductMeasurement[]> {
    const res = await db.query('SELECT * FROM product_measurements WHERE product_size_id = $1', [sizeId]);
    return res.rows.map(this.mapRowToProductMeasurement);
  }

  // Helper mappings (database snake_case to camelCase)
  private mapRowToProduct(row: any): Product {
    return {
      id: row.id,
      sku: row.sku,
      name: row.name,
      brand: row.brand,
      category: row.category,
      gender: row.gender,
      description: row.description,
      basePrice: Number(row.base_price),
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }

  private mapRowToProductSize(row: any): ProductSize {
    return {
      id: row.id,
      productId: row.product_id,
      sizeCode: row.size_code,
      stockQuantity: row.stock_quantity,
      skuVariant: row.sku_variant,
    };
  }

  private mapRowToProductMeasurement(row: any): ProductMeasurement {
    return {
      id: row.id,
      productSizeId: row.product_size_id,
      measurementType: row.measurement_type,
      valueCm: Number(row.value_cm),
      toleranceCm: Number(row.tolerance_cm),
    };
  }
}
export const productRepository = new ProductRepository();
