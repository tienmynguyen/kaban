import prisma from "@/database";
import { NewUserType, UpdateUserType } from "@/types/user.type";
import { User } from "@prisma/index";

export class UserService {
  // tạo mới user
  async createUser(data: NewUserType): Promise<User> {
    return prisma.user.create({ 
      data
    })
  }

  // cập nhật user
  async updateUser(id: number, data: UpdateUserType): Promise<User> {
    return prisma.user.update({
      where: { 
        id 
      },
      data
    })
  }

  // get user bởi email
  async getUserByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { 
        email 
      }
    })
  }

  // get user bới id
  async getUserById(id: number): Promise<User | null> {
    return prisma.user.findUnique({
      where: { 
        id 
      }
    })
  }

}
