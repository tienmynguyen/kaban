import express, { Express } from 'express'
import appRoutes from './routes/app.routes'
import { notFound } from './middlewares/notfound.middlewares'
import { defaultErrorHandler } from './middlewares/error.middlewares'
import { API_URL, envConfig } from './configs/env.configs'

const app: Express = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/v1', appRoutes)

app.use(notFound)
app.use(defaultErrorHandler)

app.listen(envConfig.PORT, () => {
  console.log(`Server đang chạy: ${API_URL}`)
})
