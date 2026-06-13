export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string; // 'shirts', 'pants', 'shoes', etc.
  gender: 'men' | 'women' | 'unisex' | 'kids';
  description?: string;
  basePrice: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductSize {
  id: string;
  productId: string;
  sizeCode: string; // 'S', 'M', 'L' etc.
  stockQuantity: number;
  skuVariant?: string;
}

export interface ProductMeasurement {
  id: string;
  productSizeId: string;
  measurementType: 'chest' | 'waist' | 'hips' | 'inseam' | 'sleeve_length' | 'shoulder_width' | 'foot_length';
  valueCm: number;
  toleranceCm: number;
}
