import { email } from "zod";
import prisma from "~/database";
import { NewUserType, UpdateUserType } from "~/types/user.type";
import { hashPassword } from "~/utils/crypto";

export class UserService {
  static async createNewUser(user: NewUserType) {
    const hash = await hashPassword(user.password);
    const data = { ...user, password: hash };
    const newUser = await prisma.users.create({ data });
    return newUser;
  }

  static async updateUser(user: UpdateUserType) {
    const { id, ...userWithoutId } = user;
    const userUpdate = await prisma.users.update({
      data: userWithoutId,
      where: { id },
    });
    return userUpdate;
  }

  static async getUserByEmail(email: string) {
    const user = await prisma.users.findUnique({
      where: { email },
    });
    return user;
  }

  static async getUserById(userId: number) {
    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return user;
  }

  static async updateUserProfileById(
    userId: number,
    data: { email?: string; name?: string; image?: string }
  ) {
    return await prisma.users.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }
}
