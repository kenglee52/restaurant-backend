import { Request, Response } from "express";
import { UnitService } from "../services/unit.service";

const service = new UnitService();
export const createUnit = async (req:Request, res: Response) => {
    try {
         const unit = await service.create(req.body);
         res.status(201).json(unit);
    } catch (error) {
         res.status(500).json({message: error});
         console.log(error);
    }
}

export const findAllUnits = async(req: Request, res: Response) =>{
   try {
         const unit = await service.findAll();
         res.status(200).json(unit);
   } catch (error) {
        res.status(500).json({message: error});
         console.log(error);
   }
}
export const findUnitById = async(req: Request, res: Response)=>{
   const id = req.params.id;
   try {
       const unit = await service.findById(Number(id));
       res.status(200).json(unit);
   } catch (error) {
       res.status(500).json({message: error});
         console.log(error);   
   }
}

export const updateUnit = async (req:Request, res: Response) =>{
    const id = req.params.id;
     try {
       const unit = await service.update(Number(id), req.body);
       res.status(200).json(unit);
   } catch (error) {
       res.status(500).json({message: error});
         console.log(error);   
   }
}

export const deleteUnit = async (req: Request, res: Response) => {
    const id = req.params.id;
     try {
       const unit = await service.delete(Number(id))
       res.status(200).json(unit);
   } catch (error) {
       res.status(500).json({message: error});
         console.log(error);   
   }
}