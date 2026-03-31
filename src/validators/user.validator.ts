import { Request, Response, NextFunction } from "express";

export const validatorCreateUser = async (req: Request, res: Response, next: NextFunction) => {
    const { password } = req.body;
    if (!password) return res.status(400).json({ message: "Password is required" });
    const p = String(password).trim();
    if (!p) return res.status(400).json({ message: "Password should not be empty" });
    req.body.password = p;
    next();
}

export const validatorUpdateUser = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { password } = req.body;
    if (!id || !password) return res.status(400).json({ message: "ID or password cannot be null" });
    const p = String(password).trim();
    if (!p) return res.status(400).json({ message: "Password should not be empty" });
    req.body.password = p;
    next();
}
