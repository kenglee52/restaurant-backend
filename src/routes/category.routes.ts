import { Router } from "express";
import * as CategoryController from "../controllers/category.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/category.validator";

const router = Router();
router.post("/category", authMiddleware, Validator.validatorCreateCategory, CategoryController.createCategory);
router.get("/category", CategoryController.findAllCategories);
router.get("/category/:id", CategoryController.findCategoryById);
router.put("/category/:id", authMiddleware, Validator.validatorUpdateCategory, CategoryController.updateCategory);
router.delete("/category/:id", authMiddleware, CategoryController.deleteCategory);

export default router;
