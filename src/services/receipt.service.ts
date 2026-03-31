import { AppDataSource } from "../config/data-source";
import { Receipt } from "../models/Receipt";

export class ReceiptService {
    private repo = AppDataSource.getRepository(Receipt);

    async create(data: any){
        const rec = this.repo.create({
            table: data.tableID ? { tableID: data.tableID } : undefined,
            employee: data.employeeID ? { employeeID: data.employeeID } : undefined,
            date: data.date,
            amount: data.amount,
            payStatus: data.payStatus
        });
        return await this.repo.save(rec);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { receiptID: id } });
    }

    async update(id: number, data: any){
        const rec = await this.repo.findOneBy({ receiptID: id });
        if(!rec) throw new Error("Receipt not found");
        this.repo.merge(rec, {
            table: data.tableID ? { tableID: data.tableID } : rec.table,
            employee: data.employeeID ? { employeeID: data.employeeID } : rec.employee,
            date: data.date,
            amount: data.amount,
            payStatus: data.payStatus
        });
        return await this.repo.save(rec);
    }

    async delete(id: number){
        const rec = await this.repo.findOneBy({ receiptID: id });
        if(!rec) throw new Error("Receipt not found");
        return await this.repo.remove(rec);
    }
}
