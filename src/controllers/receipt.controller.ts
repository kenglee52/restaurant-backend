import { Request, Response } from "express";
import { ReceiptService } from "../services/receipt.service";

const service = new ReceiptService();

export const createReceipt = async (req: Request, res: Response) => {
    try {
        const rec = await service.create(req.body);
        res.status(201).json(rec);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllReceipts = async (req: Request, res: Response) => {
    try {
        const recs = await service.findAll();
        res.status(200).json(recs);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findReceiptById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const rec = await service.findById(id);
        res.status(200).json(rec);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateReceipt = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const rec = await service.update(id, req.body);
        res.status(200).json(rec);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteReceipt = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const rec = await service.delete(id);
        res.status(200).json(rec);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
