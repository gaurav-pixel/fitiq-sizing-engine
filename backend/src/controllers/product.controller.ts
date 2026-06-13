import { Request, Response, NextFunction } from 'express';
import { productService, ProductService } from '../services/product.service';

export class ProductController {
  private service: ProductService;

  constructor(service = productService) {
    this.service = service;
  }

  getProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const product = await this.service.getProductDetails(id);
      if (!product) {
        res.status(404).json({ status: 'fail', message: 'Product not found' });
        return;
      }
      res.status(200).json({ status: 'success', data: { product } });
    } catch (err) {
      next(err);
    }
  };

  getProductBySku = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { sku } = req.params;
      const product = await this.service.getProductBySku(sku);
      if (!product) {
        res.status(404).json({ status: 'fail', message: 'Product not found' });
        return;
      }
      res.status(200).json({ status: 'success', data: { product } });
    } catch (err) {
      next(err);
    }
  };

  getProductSizes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const sizes = await this.service.getProductSizes(id);
      res.status(200).json({ status: 'success', data: { sizes } });
    } catch (err) {
      next(err);
    }
  };
}
export const productController = new ProductController();
