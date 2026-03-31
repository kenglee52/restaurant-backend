import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/data-source";
import { Role } from "../models/Role";

export const validatorCreateRole = async (req: Request, res: Response, next: NextFunction) => {
    const { roleStatus } = req.body;
    if (!roleStatus) return res.status(400).json({ message: "roleStatus is required" });
    const status = String(roleStatus).trim();
    if (!status) return res.status(400).json({ message: "roleStatus should not be empty" });
    try {
        const repo = AppDataSource.getRepository(Role);
        const existing = await repo.findOneBy({ roleStatus: status });
        if (existing) return res.status(409).json({ message: "Role already exists" });
    } catch (err) {
        return res.status(500).json({ message: "Database error checking role" });
    }
    req.body.roleStatus = status;
    next();
}

export const validatorUpdateRole = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { roleStatus } = req.body;
    if (!id || !roleStatus) return res.status(400).json({ message: "ID or roleStatus cannot be null" });
    const status = String(roleStatus).trim();
    if (!status) return res.status(400).json({ message: "roleStatus should not be empty" });
    req.body.roleStatus = status;
    next();
}
