import { Request, Response, NextFunction } from "express";

export const validatorCreateMenu = async (req: Request, res: Response, next: NextFunction) => {
    const { menuName, categoryID, unitID, price, image, description } = req.body;
    if (!menuName || !categoryID || !unitID || price === undefined) return res.status(400).json({ message: "Missing required menu fields" });
    const name = String(menuName).trim();
    if (!name) return res.status(400).json({ message: "Menu name should not be empty" });
    req.body.menuName = name;
    next();
}

export const validatorUpdateMenu = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { menuName, price } = req.body;
    if (!id || !menuName || price === undefined) return res.status(400).json({ message: "ID or required fields cannot be null" });
    const name = String(menuName).trim();
    if (!name) return res.status(400).json({ message: "Menu name should not be empty" });
    req.body.menuName = name;
    next();
}
