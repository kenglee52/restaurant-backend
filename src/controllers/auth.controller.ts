import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";

const service = new AuthService();

export const register = async (req: Request, res: Response) => {
   try {
       const user = await service.register(req.body);
       res.status(200).json(user);  
   } catch (e:any) {
         res.status(500).json({message: e.message})
   }
}

export const login = async (req: Request, res: Response) => {
  try {
    const data = await service.login(req.body.contact, req.body.password);
    res.json(data);
  } catch (e: any) {
    res.status(401).json({ message: e.message });
  }
};