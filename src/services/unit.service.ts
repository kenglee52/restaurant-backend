import { AppDataSource } from "../config/data-source";
import { Unit } from "../models/Unit";

export class UnitService {
     private unitRepo = AppDataSource.getRepository(Unit);
     async create(data: any){
         const unit = this.unitRepo.create({
                  unitName: data.unitName
         });
         return await this.unitRepo.save(unit);
     }
     async findAll(){
         return await this.unitRepo.find()
     }
     async findById(id: number){
         return await this.unitRepo.findOne({where: {unitID: id}})
     }
     async update(id: number, data: any){
        const unit = await this.unitRepo.findOneBy({unitID: id});
        if(!unit){
            throw new Error("Unit not found")
        }
        this.unitRepo.merge(unit, {
            unitName: data.unitName
        });
        return await this.unitRepo.save(unit);
     }

     async delete(id: number){
        const unit = await this.unitRepo.findOneBy({unitID: id});
        if(!unit) throw new Error("Unit not found");
        return await this.unitRepo.remove(unit);
     }
}