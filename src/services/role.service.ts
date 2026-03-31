import { AppDataSource } from "../config/data-source";
import { Role } from "../models/Role";

export class RoleService {
    private repo = AppDataSource.getRepository(Role);

    async create(data: any){
        const role = this.repo.create({ roleStatus: data.roleStatus });
        return await this.repo.save(role);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { roleID: id } });
    }

    async update(id: number, data: any){
        const role = await this.repo.findOneBy({ roleID: id });
        if(!role) throw new Error("Role not found");
        this.repo.merge(role, { roleStatus: data.roleStatus });
        return await this.repo.save(role);
    }

    async delete(id: number){
        const role = await this.repo.findOneBy({ roleID: id });
        if(!role) throw new Error("Role not found");
        return await this.repo.remove(role);
    }
}
