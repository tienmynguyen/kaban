import { CodeType } from '@/constants'

export class CustomError extends Error {
  status: number
  code: CodeType
  constructor(message: string, status: number, code: CodeType) {
    super(message)
    this.status = status
    this.code = code
  }
}

export class ValidateError extends CustomError {
  errors: Record<string, string[]>
  constructor(message: string, status: number, code: CodeType, errors: Record<string, string[]>) {
    super(message, status, code)
    this.errors = errors
  }
}
