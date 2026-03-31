import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Receipt } from "./Receipt";
import { Menu } from "./Menu";

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    orderID!: number;

    @ManyToOne(() => Receipt, receipt => receipt.orders, {
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })
    @JoinColumn({ name: "receiptID" })
    receipt!: Receipt;

    @ManyToOne(() => Menu, menu => menu.orders, {
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })
    @JoinColumn({ name: "menuID" })
    menu?: Menu;

    @Column()
    quantity!: number;
}
