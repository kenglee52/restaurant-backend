import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Employee } from "./Employee";
import { Role } from "./Role";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    userID!: number;

    @Column()
    password!: string;

    @ManyToOne(() => Role, role => role.users, {
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })
    @JoinColumn({ name: "roleID" })
    role?: Role;

    @ManyToOne(() => Employee, employee => employee.users, {
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })
    @JoinColumn({ name: "employeeID" })
    employee?: Employee;
}
