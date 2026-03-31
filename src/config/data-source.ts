import "reflect-metadata";
import dotenv from "dotenv";
import { DataSource } from "typeorm";

import { Category } from "../models/Category";
import { Employee } from "../models/Employee";
import { Menu } from "../models/Menu";
import { Order } from "../models/Order";
import { Receipt } from "../models/Receipt";
import { Role } from "../models/Role";
import { Table } from "../models/Table";
import { Unit } from "../models/Unit";
import { User } from "../models/User";

dotenv.config();

export const AppDataSource = new DataSource({
         type: "mysql",
         host: process.env.DB_HOST,
         port: Number(process.env.DB_PORT),
         username: process.env.DB_USER,
         password: process.env.DB_PASS,
         database: process.env.DB_NAME,
         synchronize: true,
         entities: {Category, Employee, Menu, Order, Receipt, Role, Table, Unit, User}
})