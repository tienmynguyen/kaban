import express, { Express } from 'express'
import appRoutes from './routes/app.routes'
import { notFound } from './middlewares/notfound.middlewares'
import { defaultErrorHandler } from './middlewares/error.middlewares'
import { configDotenv } from 'dotenv'

const app: Express = express()
configDotenv()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/v1', appRoutes)

app.use(notFound)
app.use(defaultErrorHandler)

const port: string = process.env.PORT || '8080'
app.listen(port, () => {
  console.log(`Server đang chạy: ${port}`)
})