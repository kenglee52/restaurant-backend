import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const signToken = (payload: Object) => {
         return jwt.sign(payload, process.env.JWT_SECRET!, {expiresIn: "1d"});
}