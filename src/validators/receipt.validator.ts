import { Request, Response, NextFunction } from "express";

export const validatorCreateReceipt = async (req: Request, res: Response, next: NextFunction) => {
    const { date, amount, payStatus } = req.body;
    if (!date || amount === undefined || !payStatus) return res.status(400).json({ message: "Missing receipt required fields" });
    next();
}

export const validatorUpdateReceipt = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { date, amount, payStatus } = req.body;
    if (!id || !date || amount === undefined || !payStatus) return res.status(400).json({ message: "ID or required fields cannot be null" });
    next();
}
