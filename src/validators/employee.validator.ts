import { Request, Response, NextFunction } from "express";

export const validatorCreateEmployee = async (req: Request, res: Response, next: NextFunction) => {
    const { name, gender, birth, contact } = req.body;
    if (!name || !gender || !birth || !contact) return res.status(400).json({ message: "Missing fields for employee" });
    const nm = String(name).trim();
    if (!nm) return res.status(400).json({ message: "Employee name should not be empty" });
    req.body.name = nm;
    next();
}

export const validatorUpdateEmployee = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { name, gender, birth, contact } = req.body;
    if (!id || !name || !gender || !birth || !contact) return res.status(400).json({ message: "ID or fields cannot be null" });
    const nm = String(name).trim();
    if (!nm) return res.status(400).json({ message: "Employee name should not be empty" });
    req.body.name = nm;
    next();
}
