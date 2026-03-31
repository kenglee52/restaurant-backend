import { Router } from "express";
import * as OrderController from "../controllers/order.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/order.validator";

const router = Router();
router.post("/order", authMiddleware, Validator.validatorCreateOrder, OrderController.createOrder);
router.get("/order", OrderController.findAllOrders);
router.get("/order/:id", OrderController.findOrderById);
router.put("/order/:id", authMiddleware, Validator.validatorUpdateOrder, OrderController.updateOrder);
router.delete("/order/:id", authMiddleware, OrderController.deleteOrder);

export default router;
