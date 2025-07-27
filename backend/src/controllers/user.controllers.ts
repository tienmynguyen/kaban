import prisma from "~/database";
import { getUserById,updateUserProfileById } from '~/services/users.services'
import { Request, Response } from "express";

export const getUserProfileController = async (req: Request, res: Response) => {
    const userId = Number(req.params.id)
    const user = await getUserById(userId)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
}

export const updateUserProfileController = async (req: Request, res: Response) => {
  const userId = Number(req.params.id)
  const { email, name, image } = req.body

  try {
    const updatedUser = await updateUserProfileById(userId, { email, name, image })
    res.json(updatedUser)
  } catch (err) {
    res.status(400).json({ error: 'Update failed', detail: err })
  }
}