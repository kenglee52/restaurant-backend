import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { Unit } from "./Unit";
import { Category } from "./Category";
import { Order } from "./Order";
@Entity()
export class Menu {
   @PrimaryGeneratedColumn()
   menuID!: number;

      @Column()
      menuName!: string;

   @ManyToOne(() => Category, category => category.menus, {
         onDelete: "CASCADE",
         onUpdate: "CASCADE"
   })
   @JoinColumn({name: "categoryID"})
   category!: Category

   @ManyToOne(() => Unit, unit => unit.menus, {
         onDelete: "CASCADE",
         onUpdate: "CASCADE"
   })
   @JoinColumn({name: "unitID"})
   unit!: Unit;

   @Column()
   price!: number;

   @Column()
   image!: string;

   @Column()
   description!: string;

      @OneToMany(() => Order, order => order.menu)
      orders!: Order[];
}