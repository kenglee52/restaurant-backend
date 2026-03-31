import { AppDataSource } from "../config/data-source";
import { Menu } from "../models/Menu";

export class MenuService {
    private repo = AppDataSource.getRepository(Menu);

    async create(data: any){
        const menu = this.repo.create({
            menuName: data.menuName,
            category: data.categoryID ? { categoryID: data.categoryID } : undefined,
            unit: data.unitID ? { unitID: data.unitID } : undefined,
            price: data.price,
            image: data.image,
            description: data.description
        });
        return await this.repo.save(menu);
    }

    async findAll(){
        return await this.repo.find();
    }

    async findById(id: number){
        return await this.repo.findOne({ where: { menuID: id } });
    }

    async update(id: number, data: any){
        const menu = await this.repo.findOneBy({ menuID: id });
        if(!menu) throw new Error("Menu not found");
        this.repo.merge(menu, {
            menuName: data.menuName,
            category: data.categoryID ? { categoryID: data.categoryID } : menu.category,
            unit: data.unitID ? { unitID: data.unitID } : menu.unit,
            price: data.price,
            image: data.image,
            description: data.description
        });
        return await this.repo.save(menu);
    }

    async delete(id: number){
        const menu = await this.repo.findOneBy({ menuID: id });
        if(!menu) throw new Error("Menu not found");
        return await this.repo.remove(menu);
    }
}
