import { Request, Response, NextFunction } from "express";
import { gradingService } from "../services/grading.service";

export const gradingController = {
  async gradeItem(req: Request, res: Response, next: NextFunction) {
    try {
      const { product_name, category, sub_category, expected_color, reason, sub_reason, customer_notes, price, imageBase64, imageFormat } = req.body;
      const result = await gradingService.gradeReturnedItem({ product_name, category, sub_category, expected_color, reason, sub_reason, customer_notes, price, imageBase64, imageFormat });
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }
};
