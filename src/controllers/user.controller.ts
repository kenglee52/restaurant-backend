import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const service = new UserService();

export const createUser = async (req: Request, res: Response) => {
    try {
        const u = await service.create(req.body);
        res.status(201).json(u);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await service.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findUserById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const u = await service.findById(id);
        res.status(200).json(u);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const u = await service.update(id, req.body);
        res.status(200).json(u);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const u = await service.delete(id);
        res.status(200).json(u);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
