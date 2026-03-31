import { AppDataSource } from "../config/data-source";
import { User } from "../models/User";
import { Employee } from "../models/Employee";
import { Role } from "../models/Role";
import { hashPassword, comparePassword } from "../utils/hash";
import { signToken } from "../helpers/jwt";

export class AuthService {
  private repo = AppDataSource.getRepository(User);
  private employeeRepo = AppDataSource.getRepository(Employee);
  private roleRepo = AppDataSource.getRepository(Role);

        async register(data: any){
          data.password = await hashPassword(data.password);
          // attach by contact if provided
          if (data.contact) {
            const emp = await this.employeeRepo.findOne({ where: { contact: data.contact } });
            if (emp) data.employee = emp;
          }

          // attach by employeeID if provided (form sends employeeID)
          if (data.employeeID) {
            const empById = await this.employeeRepo.findOne({ where: { employeeID: Number(data.employeeID) } });
            if (empById) data.employee = empById;
          }

          // attach role if roleID provided
          if (data.roleID) {
            const role = await this.roleRepo.findOne({ where: { roleID: Number(data.roleID) } });
            if (role) data.role = role;
          }

          const user = this.repo.create(data);
          return this.repo.save(user);
        }

    
  async login(contact: string, password: string) {
    const employee = await this.employeeRepo.findOne({ where: { contact }, relations: ["users"] });
    if (!employee) throw new Error("User not found");

    const user = employee.users && employee.users.length > 0 ? employee.users[0] : undefined;
    if (!user) throw new Error("User not found");

    const ok = await comparePassword(password, user.password);
    if (!ok) throw new Error("Wrong password");

    return {
      token: signToken({ id: user.userID }),
      user
    };
  }
}