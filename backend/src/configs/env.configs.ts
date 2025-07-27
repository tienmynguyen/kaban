import { config } from 'dotenv'
import { z } from 'zod'
import fs from 'fs'
import path from 'path'
import chalk from 'chalk'

config({ path: '.env' })

if (!fs.existsSync(path.resolve('.env'))) {
  console.log(chalk.red('Không tìm thấy file môi trường .env'))
  process.exit(1)
}

// Định nghĩa schema cho các biến môi trường
const envSchema = z.object({
  PORT: z.coerce.number().default(8080),
  PROTOCOL: z.enum(['http', 'https']),
  DOMAIN: z.string(),
  DATABASE_URL: z.string(),
  PASSWORD_HASH_SECRET: z.string(),
  ACCESS_TOKEN_SECRET: z.string(),
  ACCESS_TOKEN_EXPIRES_IN: z.string(),
  REFRESH_TOKEN_SECRET: z.string(),
  REFRESH_TOKEN_EXPIRES_IN: z.string()
})

// Kiểm tra xem process.env có hợp lệ với envSchema không
const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  console.error(chalk.red('Biến môi trường không hợp lệ!'))
  console.error(parsedEnv.error.format)
  process.exit(1)
}

export const envConfig = parsedEnv.data
export const API_URL = `${envConfig.PROTOCOL}://${envConfig.DOMAIN}:${envConfig.PORT}`
