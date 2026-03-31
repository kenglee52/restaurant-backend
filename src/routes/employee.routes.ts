import { Router } from "express";
import * as EmployeeController from "../controllers/employee.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/employee.validator";

const router = Router();
router.post("/employee", authMiddleware, Validator.validatorCreateEmployee, EmployeeController.createEmployee);
router.get("/employee", EmployeeController.findAllEmployees);
router.get("/employee/:id", EmployeeController.findEmployeeById);
router.put("/employee/:id", authMiddleware, Validator.validatorUpdateEmployee, EmployeeController.updateEmployee);
router.delete("/employee/:id", authMiddleware, EmployeeController.deleteEmployee);

export default router;
