import { Response } from 'express'
import { CodeType } from '@/constants'

export const sendSuccess = <T>({
  res,
  message,
  data,
  status = 200
}: {
  res: Response
  message?: string
  data?: T
  status: number
}): Response => {
  return res.status(status).json({
    success: true,
    data,
    message
  })
}

export const sendError = <D = unknown>({
  res,
  code,
  message,
  details,
  status = 400
}: {
  res: Response
  code: CodeType
  message: string
  details?: D
  status: number
}): Response => {
  return res.status(status).json({
    success: false,
    error: {
      code,
      message,
      details
    }
  })
}
