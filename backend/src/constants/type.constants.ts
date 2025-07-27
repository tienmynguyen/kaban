export const TokenTypeValue = {
  ACCESS_TOKEN: "ACCESS_TOKEN",
  REFRESH_TOKEN: "REFRESH_TOKEN",
} as const

export type TokenType = (typeof TokenTypeValue)[keyof typeof TokenTypeValue]
