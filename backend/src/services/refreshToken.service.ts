import prisma from '@/database'
import { NewRefreshTokenType } from '@/types/refreshToken.type'
import { RefreshToken } from '@prisma/index'

export class RefreshTokenService {
  // tạo mới refresh token
  async createRefreshToken(data: NewRefreshTokenType): Promise<RefreshToken> {
    return prisma.refreshToken.create({
      data
    })
  }

  // xóa refresh token
  async deleteRefreshToken(token: string): Promise<RefreshToken> {
    return prisma.refreshToken.delete({
      where: {
        token
      }
    })
  }

  // get refresh token theo token
  async getTokenbyToken(token: string): Promise<RefreshToken | null> {
    return prisma.refreshToken.findFirst({
      where: {
        token
      }
    })
  }
}
