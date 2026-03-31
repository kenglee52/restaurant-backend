import { Request, Response, NextFunction } from "express";

export const validatorCreateTable = async (req: Request, res: Response, next: NextFunction) => {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Table status is required" });
    const s = String(status).trim();
    if (!s) return res.status(400).json({ message: "Table status should not be empty" });
    req.body.status = s;
    next();
}

export const validatorUpdateTable = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { status } = req.body;
    if (!id || !status) return res.status(400).json({ message: "ID or status cannot be null" });
    const s = String(status).trim();
    if (!s) return res.status(400).json({ message: "Table status should not be empty" });
    req.body.status = s;
    next();
}
