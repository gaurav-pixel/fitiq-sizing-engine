import { Router } from "express";
import { gradingController } from "../controllers/grading.controller";

const router = Router();
router.post("/", gradingController.gradeItem);
export default router;
