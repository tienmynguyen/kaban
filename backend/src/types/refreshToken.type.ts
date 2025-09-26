export type NewRefreshTokenType = {
  token: string
  userId: number
}

export type RefreshTokenType = Partial<NewRefreshTokenType>
