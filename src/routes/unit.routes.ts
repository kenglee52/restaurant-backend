import { Router } from "express";
import * as UnitController from "../controllers/unit.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as ValidatorUnit from "../validators/unit.validator";

const router =  Router();
router.post("/unit", authMiddleware, ValidatorUnit.validatorCreateUnit, UnitController.createUnit);
router.get("/unit", UnitController.findAllUnits);
router.get("/unit/:id", UnitController.findUnitById);
router.put("/unit/:id", authMiddleware, ValidatorUnit.validatorUpdateUnit, UnitController.updateUnit);
router.delete("/unit/:id", authMiddleware, UnitController.deleteUnit);

export default router;