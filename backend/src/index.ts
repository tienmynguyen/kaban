import express, { Express } from 'express';
import cors from 'cors';
import appRoutes from './routes/app.route';
import { notFound } from './middlewares/notfound.middleware';
import { defaultErrorHandler } from './middlewares/error.middleware';
import { API_URL, envConfig } from './configs/env.config';

const app: Express = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization']
}));
 
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use('/api/v1', appRoutes);

app.use(notFound);
app.use(defaultErrorHandler);
 
app.listen(envConfig.PORT, () => {
  console.log(`Server đang chạy: ${API_URL}`);
});
