import { RequestHandler, Request, Response, NextFunction } from 'express'
import { ZodSchema, ZodIssue } from 'zod'
import { ValidateError } from '@/utils/error'
import { CodeTypeValue, RequestTargetType } from '@/constants'

export const validate = (schema: ZodSchema<unknown>, target: RequestTargetType): RequestHandler => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const data = req[target]
    const result = schema.safeParse(data)

    if (!result.success) {
      const unrecognized = result.error.issues.find((issue) => issue.code === 'unrecognized_keys')

      if (unrecognized) {
        // If there are unrecognized keys, we can extract them and return a specific error
        const keys = (unrecognized as ZodIssue & { keys?: string[] }).keys ?? []
        return next(
          new ValidateError('Dữ liệu gửi lên có trường không hợp lệ!', 400, CodeTypeValue.VALIDATION_ERROR, {
            keys
          })
        )
      } else {
        const fieldErrors = Object.fromEntries(
          Object.entries(result.error.flatten().fieldErrors).filter(([, v]) => v !== undefined)
        ) as Record<string, string[]>
        return next(new ValidateError('Dữ liệu không hợp lệ!', 422, CodeTypeValue.INVALID_DATA, fieldErrors))
      }
    }

    req[target] = result.data
    return next()
  }
}
