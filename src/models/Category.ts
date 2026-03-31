import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Menu } from "./Menu";

@Entity()
export class Category {
    @PrimaryGeneratedColumn()
    categoryID!: number;

    @Column()
    categoryName!: string;

    @OneToMany(() => Menu, menu => menu.category)
    menus!: Menu[];
}