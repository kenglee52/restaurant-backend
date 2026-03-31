import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/data-source";
import { Unit } from "../models/Unit";

export const validatorCreateUnit = async(req: Request, res: Response, next: NextFunction) => {
    const { unitName } = req.body;
    if (!unitName) {
        return res.status(400).json({ message: "Unit should not be nullable" })
    }

    const name = String(unitName).trim();
    if (!name) {
        return res.status(400).json({ message: "Unit name should not be empty" })
    }

    try {
        const unitRepository = AppDataSource.getRepository(Unit);
        const existing = await unitRepository.findOneBy({ unitName: name });
        if (existing) {
            return res.status(409).json({ message: "Unit already exists" });
        }
    } catch (err) {
        return res.status(500).json({ message: "Database error checking unit" });
    }

    req.body.unitName = name;
    next();
}

export const validatorUpdateUnit = async(req: Request, res: Response, next: NextFunction) =>{
    const id = req.params.id;
    const {unitName} = req.body;
    if(!id || !unitName){
        return res.status(400).json({message: "ID or unit can not be null"});
    }
    const name = String(unitName).trim();
    if (!name) {
        return res.status(400).json({ message: "Unit name should not be empty" })
    }
    next();
}