import { Router } from "express";
import * as MenuController from "../controllers/menu.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/menu.validator";

const router = Router();
router.post("/menu", authMiddleware, Validator.validatorCreateMenu, MenuController.createMenu);
router.get("/menu", MenuController.findAllMenus);
router.get("/menu/:id", MenuController.findMenuById);
router.put("/menu/:id", authMiddleware, Validator.validatorUpdateMenu, MenuController.updateMenu);
router.delete("/menu/:id", authMiddleware, MenuController.deleteMenu);

export default router;
