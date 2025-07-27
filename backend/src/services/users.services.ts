import prisma from "~/database"
import { NewUserType, UpdateUserType } from "~/types/user.type";
import { hashPassword } from "~/utils/crypto";

export const createNewUser = async (user: NewUserType) => {
  const hash = await hashPassword(user.password)
  const data = {...user, password: hash}
  const newUser = await prisma.users.create({
    data: data
  })
  return newUser
}

export const updateUser = async (user: UpdateUserType) => {
  const {id, ...userWithoutId} = user
  const userUpdate = prisma.users.update({
    data: userWithoutId,
    where: {
      id: id
    }
  })
  return userUpdate
}

export const getUserByEmail = async (email: string) => {
  const user = await prisma.users.findUnique({
    where: { 
      email: email
    }
  })
  return user
}

