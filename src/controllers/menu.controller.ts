import { Request, Response } from "express";
import { MenuService } from "../services/menu.service";

const service = new MenuService();

export const createMenu = async (req: Request, res: Response) => {
    try {
        const menu = await service.create(req.body);
        res.status(201).json(menu);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllMenus = async (req: Request, res: Response) => {
    try {
        const menus = await service.findAll();
        res.status(200).json(menus);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findMenuById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const menu = await service.findById(id);
        res.status(200).json(menu);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateMenu = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const menu = await service.update(id, req.body);
        res.status(200).json(menu);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteMenu = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const menu = await service.delete(id);
        res.status(200).json(menu);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
