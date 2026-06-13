import { productRepository, ProductRepository } from '../repositories/product.repository';
import { Product, ProductSize, ProductMeasurement } from '../models/product';

export class ProductService {
  private repo: ProductRepository;

  constructor(repo = productRepository) {
    this.repo = repo;
  }

  async getProductDetails(productId: string): Promise<Product | null> {
    return this.repo.findById(productId);
  }

  async getProductBySku(sku: string): Promise<Product | null> {
    return this.repo.findBySku(sku);
  }

  async getProductSizes(productId: string): Promise<ProductSize[]> {
    return this.repo.findSizesByProductId(productId);
  }

  async getProductMeasurements(sizeId: string): Promise<ProductMeasurement[]> {
    return this.repo.findMeasurementsBySizeId(sizeId);
  }
}
export const productService = new ProductService();
