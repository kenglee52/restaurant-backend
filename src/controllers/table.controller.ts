import { Request, Response } from "express";
import { TableService } from "../services/table.service";

const service = new TableService();

export const createTable = async (req: Request, res: Response) => {
    try {
        const t = await service.create(req.body);
        res.status(201).json(t);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllTables = async (req: Request, res: Response) => {
    try {
        const ts = await service.findAll();
        res.status(200).json(ts);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findTableById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const t = await service.findById(id);
        res.status(200).json(t);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateTable = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const t = await service.update(id, req.body);
        res.status(200).json(t);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteTable = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const t = await service.delete(id);
        res.status(200).json(t);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
