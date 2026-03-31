import { Router } from "express";
import * as UserController from "../controllers/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import * as Validator from "../validators/user.validator";

const router = Router();
router.post("/user", authMiddleware, Validator.validatorCreateUser, UserController.createUser);
router.get("/user", UserController.findAllUsers);
router.get("/user/:id", UserController.findUserById);
router.put("/user/:id", authMiddleware, Validator.validatorUpdateUser, UserController.updateUser);
router.delete("/user/:id", authMiddleware, UserController.deleteUser);

export default router;
