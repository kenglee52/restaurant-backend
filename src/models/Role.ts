import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { User } from "./User";

@Entity()
export class Role {
    @PrimaryGeneratedColumn()
    roleID!: number;

    @Column()
    roleStatus!: string;

    @OneToMany(() => User, user => user.role)
    users!: User[];
}