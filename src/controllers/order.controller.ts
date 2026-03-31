import { Request, Response } from "express";
import { OrderService } from "../services/order.service";

const service = new OrderService();

export const createOrder = async (req: Request, res: Response) => {
    try {
        const ord = await service.create(req.body);
        res.status(201).json(ord);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllOrders = async (req: Request, res: Response) => {
    try {
        const orders = await service.findAll();
        res.status(200).json(orders);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findOrderById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const ord = await service.findById(id);
        res.status(200).json(ord);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateOrder = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const ord = await service.update(id, req.body);
        res.status(200).json(ord);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteOrder = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const ord = await service.delete(id);
        res.status(200).json(ord);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
