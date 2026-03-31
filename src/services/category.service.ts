import { AppDataSource } from "../config/data-source";
import { Category } from "../models/Category";

export class CategoryService {
    private repo = AppDataSource.getRepository(Category);

    async create(data: any){
        const cat = this.repo.create({ categoryName: data.categoryName });
        return await this.repo.save(cat);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { categoryID: id } });
    }

    async update(id: number, data: any){
        const cat = await this.repo.findOneBy({ categoryID: id });
        if(!cat) throw new Error("Category not found");
        this.repo.merge(cat, { categoryName: data.categoryName });
        return await this.repo.save(cat);
    }

    async delete(id: number){
        const cat = await this.repo.findOneBy({ categoryID: id });
        if(!cat) throw new Error("Category not found");
        return await this.repo.remove(cat);
    }
}
