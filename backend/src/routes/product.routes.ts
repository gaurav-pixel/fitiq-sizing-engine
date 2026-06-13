import { Router } from 'express';
import { productController } from '../controllers/product.controller';

const router = Router();

// Retrieve product details by UUID
router.get('/:id', productController.getProduct);

// Retrieve product details by SKU
router.get('/sku/:sku', productController.getProductBySku);

// Retrieve available sizes for product
router.get('/:id/sizes', productController.getProductSizes);

export default router;
