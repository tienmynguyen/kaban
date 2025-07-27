import prisma from "~/database";
import { Request, Response } from "express";

export const getUserProfile = async (req: Request, res: Response) => {
    const userId = Number(req.params.id)

    const user = await prisma.users.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email:true,
            name: true,
            image: true,
            createdAt: true,
            updatedAt:true,

        }
    })
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
}

export const updateUserProfile = async (req: Request, res: Response) => {
    const userId = Number(req.params.id)
    const { email, name, image } = req.body
    // const now = new Date()
    try {
        const updated = await prisma.users.update({
            where: { id: userId },
            data: { email, name, image },
            select: {
                 id: true,
            email:true,
            name: true,
            image: true,
            createdAt: true,
            updatedAt:true,
            }
        })
        res.json(updated)
    } catch (err) {
        res.status(400).json({error:'Update failed'})
    }
}