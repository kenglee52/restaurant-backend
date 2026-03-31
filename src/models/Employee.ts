import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Receipt } from "./Receipt";
import { User } from "./User";

@Entity()
export class Employee {
    @PrimaryGeneratedColumn()
    employeeID!: number;

    @Column()
    name!: string;

    @Column()
    gender!: string;

    @Column({ type: "date" })
    birth!: Date;

    @Column()
    contact!: string;


    @OneToMany(() => Receipt, receipt => receipt.employee)
    receipts!: Receipt[];

    @OneToMany(() => User, user => user.employee)
    users!: User[];

}