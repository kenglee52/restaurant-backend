import { Request, Response } from "express";
import { RoleService } from "../services/role.service";

const service = new RoleService();

export const createRole = async (req: Request, res: Response) => {
    try {
        const role = await service.create(req.body);
        res.status(201).json(role);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllRoles = async (req: Request, res: Response) => {
    try {
        const roles = await service.findAll();
        res.status(200).json(roles);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findRoleById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const role = await service.findById(id);
        res.status(200).json(role);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateRole = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const role = await service.update(id, req.body);
        res.status(200).json(role);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteRole = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const role = await service.delete(id);
        res.status(200).json(role);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
