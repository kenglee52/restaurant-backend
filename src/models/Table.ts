import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Receipt } from "./Receipt";

@Entity()
export class Table {
    @PrimaryGeneratedColumn()
    tableID!: number;

    @Column()
    status!: string;

    @OneToMany(() => Receipt, receipt => receipt.table)
    receipts!: Receipt[];
}