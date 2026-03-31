import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/data-source";
import { Category } from "../models/Category";

export const validatorCreateCategory = async (req: Request, res: Response, next: NextFunction) => {
    const { categoryName } = req.body;
    if (!categoryName) return res.status(400).json({ message: "Category name is required" });
    const name = String(categoryName).trim();
    if (!name) return res.status(400).json({ message: "Category name should not be empty" });
    try {
        const repo = AppDataSource.getRepository(Category);
        const existing = await repo.findOneBy({ categoryName: name });
        if (existing) return res.status(409).json({ message: "Category already exists" });
    } catch (err) {
        return res.status(500).json({ message: "Database error checking category" });
    }
    req.body.categoryName = name;
    next();
}

export const validatorUpdateCategory = async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const { categoryName } = req.body;
    if (!id || !categoryName) return res.status(400).json({ message: "ID or categoryName cannot be null" });
    const name = String(categoryName).trim();
    if (!name) return res.status(400).json({ message: "Category name should not be empty" });
    req.body.categoryName = name;
    next();
}
