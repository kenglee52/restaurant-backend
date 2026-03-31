import { AppDataSource } from "../config/data-source";
import { Table } from "../models/Table";

export class TableService {
    private repo = AppDataSource.getRepository(Table);

    async create(data: any){
        const t = this.repo.create({ status: data.status });
        return await this.repo.save(t);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { tableID: id } });
    }

    async update(id: number, data: any){
        const t = await this.repo.findOneBy({ tableID: id });
        if(!t) throw new Error("Table not found");
        this.repo.merge(t, { status: data.status });
        return await this.repo.save(t);
    }

    async delete(id: number){
        const t = await this.repo.findOneBy({ tableID: id });
        if(!t) throw new Error("Table not found");
        return await this.repo.remove(t);
    }
}
