import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authMiddleware = (req: Request, res: Response, next: NextFunction) =>{
     const bearer = req.headers.authorization;
     if(!bearer) return res.status(401).json({message: "No token"});
     const token = bearer.split(" ")[1];
     try {
         const decoded = jwt.verify(token, process.env.JWT_SECRET!);
         (req as any).user = decoded;
         next();
     } catch (error) {
         res.status(401).json({message: "Invalid token"});
     }
}