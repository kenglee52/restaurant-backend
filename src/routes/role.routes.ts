import { Router } from "express";
import * as RoleController from "../controllers/role.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/role.validator";

const router = Router();
router.post("/role", authMiddleware, Validator.validatorCreateRole, RoleController.createRole);
router.get("/role", RoleController.findAllRoles);
router.get("/role/:id", RoleController.findRoleById);
router.put("/role/:id", authMiddleware, Validator.validatorUpdateRole, RoleController.updateRole);
router.delete("/role/:id", authMiddleware, RoleController.deleteRole);

export default router;
