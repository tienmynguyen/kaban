// mở rộng kiểu dữ liệu của request gửi lên server
declare namespace Express {
  export interface Request {
    userId?: number
  }
}
