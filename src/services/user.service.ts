import { AppDataSource } from "../config/data-source";
import { User } from "../models/User";

export class UserService {
    private repo = AppDataSource.getRepository(User);

    async create(data: any){
        const u = this.repo.create({
            password: data.password,
            role: data.roleID ? { roleID: data.roleID } : undefined,
            employee: data.employeeID ? { employeeID: data.employeeID } : undefined
        });
        return await this.repo.save(u);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { userID: id } });
    }

    async update(id: number, data: any){
        const u = await this.repo.findOneBy({ userID: id });
        if(!u) throw new Error("User not found");
        this.repo.merge(u, {
            password: data.password,
            role: data.roleID ? { roleID: data.roleID } : u.role,
            employee: data.employeeID ? { employeeID: data.employeeID } : u.employee
        });
        return await this.repo.save(u);
    }

    async delete(id: number){
        const u = await this.repo.findOneBy({ userID: id });
        if(!u) throw new Error("User not found");
        return await this.repo.remove(u);
    }
}
