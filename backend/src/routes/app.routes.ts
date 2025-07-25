import { Request, Response, Router } from 'express'

const appRoutes: Router = Router()

appRoutes.get('/', (req: Request, res: Response) => {
  res.status(200).json({"hello": "Hello from api"})
})

export default appRoutes
