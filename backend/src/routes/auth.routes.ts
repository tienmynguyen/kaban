import { Router } from 'express';
import { AuthController } from '~/controllers/auth.controllers';
import { validate } from '~/middlewares/validate.middlewares';
import { wrapRequestHandler } from '~/utils/handlers';
import { LoginBody, RegisterBody } from '~/validations/auth.validations';

const authRoutes: Router = Router();

authRoutes.post('/login', validate(LoginBody), wrapRequestHandler(AuthController.login));
authRoutes.post('/register', validate(RegisterBody), wrapRequestHandler(AuthController.register));
authRoutes.post('/logout', wrapRequestHandler(AuthController.logout)); // nên wrap luôn cho nhất quán

export default authRoutes;
