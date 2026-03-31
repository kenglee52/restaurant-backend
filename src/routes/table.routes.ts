import { Router } from "express";
import * as TableController from "../controllers/table.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/table.validator";

const router = Router();
router.post("/table", authMiddleware, Validator.validatorCreateTable, TableController.createTable);
router.get("/table", TableController.findAllTables);
router.get("/table/:id", TableController.findTableById);
router.put("/table/:id", authMiddleware, Validator.validatorUpdateTable, TableController.updateTable);
router.delete("/table/:id", authMiddleware, TableController.deleteTable);

export default router;
