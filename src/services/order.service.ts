import { AppDataSource } from "../config/data-source";
import { Order } from "../models/Order";

export class OrderService {
    private repo = AppDataSource.getRepository(Order);

    async create(data: any){
        const ord = this.repo.create({
            receipt: data.receiptID ? { receiptID: data.receiptID } : undefined,
            menu: data.menuID ? { menuID: data.menuID } : undefined,
            quantity: data.quantity
        });
        return await this.repo.save(ord);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { orderID: id } });
    }

    async update(id: number, data: any){
        const ord = await this.repo.findOneBy({ orderID: id });
        if(!ord) throw new Error("Order not found");
        this.repo.merge(ord, {
            receipt: data.receiptID ? { receiptID: data.receiptID } : ord.receipt,
            menu: data.menuID ? { menuID: data.menuID } : ord.menu,
            quantity: data.quantity
        });
        return await this.repo.save(ord);
    }

    async delete(id: number){
        const ord = await this.repo.findOneBy({ orderID: id });
        if(!ord) throw new Error("Order not found");
        return await this.repo.remove(ord);
    }
}
