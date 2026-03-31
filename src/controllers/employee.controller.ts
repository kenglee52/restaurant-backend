import { Request, Response } from "express";
import { EmployeeService } from "../services/employee.service";

const service = new EmployeeService();

export const createEmployee = async (req: Request, res: Response) => {
    try {
        const emp = await service.create(req.body);
        res.status(201).json(emp);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findAllEmployees = async (req: Request, res: Response) => {
    try {
        const emps = await service.findAll();
        res.status(200).json(emps);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const findEmployeeById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const emp = await service.findById(id);
        res.status(200).json(emp);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const updateEmployee = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const emp = await service.update(id, req.body);
        res.status(200).json(emp);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}

export const deleteEmployee = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const emp = await service.delete(id);
        res.status(200).json(emp);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error });
    }
}
