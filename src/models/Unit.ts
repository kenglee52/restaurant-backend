import { Entity, PrimaryGeneratedColumn, Column , OneToMany} from "typeorm";
import { Menu } from "./Menu";

@Entity()
export class Unit {
    @PrimaryGeneratedColumn()
    unitID!: number;
    
    @Column()
    unitName!: string;

    @OneToMany(() => Menu, menu => menu.unit)
    menus!: Menu[];
}