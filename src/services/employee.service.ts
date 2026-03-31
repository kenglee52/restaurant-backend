import { AppDataSource } from "../config/data-source";
import { Employee } from "../models/Employee";

export class EmployeeService {
    private repo = AppDataSource.getRepository(Employee);

    async create(data: any){
        const emp = this.repo.create({
            name: data.name,
            gender: data.gender,
            birth: data.birth,
            contact: data.contact
        });
        return await this.repo.save(emp);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { employeeID: id } });
    }

    async update(id: number, data: any){
        const emp = await this.repo.findOneBy({ employeeID: id });
        if(!emp) throw new Error("Employee not found");
        this.repo.merge(emp, {
            name: data.name,
            gender: data.gender,
            birth: data.birth,
            contact: data.contact
        });
        return await this.repo.save(emp);
    }

    async delete(id: number){
        const emp = await this.repo.findOneBy({ employeeID: id });
        if(!emp) throw new Error("Employee not found");
        return await this.repo.remove(emp);
    }
}
