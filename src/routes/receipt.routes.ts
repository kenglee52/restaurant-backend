import { Router } from "express";
import * as ReceiptController from "../controllers/receipt.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/receipt.validator";

const router = Router();
router.post("/receipt", authMiddleware, Validator.validatorCreateReceipt, ReceiptController.createReceipt);
router.get("/receipt", ReceiptController.findAllReceipts);
router.get("/receipt/:id", ReceiptController.findReceiptById);
router.put("/receipt/:id", authMiddleware, Validator.validatorUpdateReceipt, ReceiptController.updateReceipt);
router.delete("/receipt/:id", authMiddleware, ReceiptController.deleteReceipt);

export default router;
