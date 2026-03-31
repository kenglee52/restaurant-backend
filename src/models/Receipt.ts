import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { Table } from "./Table";
import { Employee } from "./Employee";
import { Order } from "./Order";

@Entity()
export class Receipt {
    @PrimaryGeneratedColumn()
    receiptID!: number;

    @ManyToOne(() => Table, table => table.receipts, {
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })
    @JoinColumn({ name: "tableID" })
    table?: Table;

    @ManyToOne(() => Employee, employee => employee.receipts, {
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })
    @JoinColumn({ name: "employeeID" })
    employee?: Employee;

    @Column({ type: "timestamp" })
    date!: Date;

    @Column()
    amount!: number;

    @Column()
    payStatus!: string;

    @OneToMany(() => Order, order => order.receipt)
    orders!: Order[];
}
