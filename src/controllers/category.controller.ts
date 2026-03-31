import { Request, Response } from "express";
import { CategoryService } from "../services/category.service";

const service = new CategoryService();

export const createCategory = async (req: Request, res: Response) => {
    try {
        const cat = await service.create(req.body);
        res.status(201).json(cat);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllCategories = async (req: Request, res: Response) => {
    try {
        const cats = await service.findAll();
        res.status(200).json(cats);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findCategoryById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const cat = await service.findById(id);
        res.status(200).json(cat);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateCategory = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const cat = await service.update(id, req.body);
        res.status(200).json(cat);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteCategory = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const cat = await service.delete(id);
        res.status(200).json(cat);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
