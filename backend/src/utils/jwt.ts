import jwt from 'jsonwebtoken'
import { envConfig } from '@/configs/env.config'

type TokenPayload = string | object | Buffer

// Generic function to sign a token
const signToken = (payload: TokenPayload, secret: string, options: jwt.SignOptions): Promise<string> => {
  return new Promise((resolve, reject) => {
    jwt.sign(payload, secret, options, (err, token) => {
      if (err || !token) return reject(err || new Error('Không thể tạo token!'))
      resolve(token)
    })
  })
}

// Generic function to verify a token
const verifyToken = (token: string, secret: string, options: jwt.VerifyOptions): Promise<jwt.JwtPayload | string> => {
  return new Promise((resolve, reject) => {
    jwt.verify(token, secret, options, (err, decoded) => {
      if (err || !decoded) return reject(err || new Error('Token không hợp lệ!'))
      resolve(decoded)
    })
  })
}

// ==== SIGN METHODS ====

// access token
export const signAccessToken = (payload: TokenPayload, options: jwt.SignOptions = {}) => {
  return signToken(payload, envConfig.ACCESS_TOKEN_SECRET, {
    algorithm: 'HS256',
    expiresIn: envConfig.ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions['expiresIn'],
    ...options
  })
}

// refresh token
export const signRefreshToken = (payload: TokenPayload, options: jwt.SignOptions = {}) => {
  return signToken(payload, envConfig.REFRESH_TOKEN_SECRET, {
    algorithm: 'HS256',
    expiresIn: envConfig.REFRESH_TOKEN_EXPIRES_IN as jwt.SignOptions['expiresIn'],
    ...options
  })
}

// ==== VERIFY METHODS ====

// access token
export const verifyAccessToken = (token: string, options: jwt.VerifyOptions = {}) => {
  return verifyToken(token, envConfig.ACCESS_TOKEN_SECRET, {
    algorithms: ['HS256'],
    ...options
  })
}

export const verifyRefreshToken = (token: string, options: jwt.VerifyOptions = {}) => {
  return verifyToken(token, envConfig.REFRESH_TOKEN_SECRET, {
    algorithms: ['HS256'],
    ...options
  })
}


