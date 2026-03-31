import { Request, Response, NextFunction } from "express";

export const validatorCreateOrder = async (req: Request, res: Response, next: NextFunction) => {
    const { receiptID, quantity } = req.body;
    if (!receiptID || quantity === undefined) return res.status(400).json({ message: "Missing receiptID or quantity" });
    if (Number(quantity) <= 0) return res.status(400).json({ message: "Quantity must be greater than zero" });
    next();
}

export const validatorUpdateOrder = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { receiptID, quantity } = req.body;
    if (!id || !receiptID || quantity === undefined) return res.status(400).json({ message: "ID or required fields cannot be null" });
    if (Number(quantity) <= 0) return res.status(400).json({ message: "Quantity must be greater than zero" });
    next();
}
