import express from 'express';
import { UserController } from '~/controllers/user.controllers';
import { wrapRequestHandler } from '~/utils/handlers';

const router = express.Router();

router.get('/:id', wrapRequestHandler(UserController.getProfile));
router.put('/:id', wrapRequestHandler(UserController.updateProfile));

export default router;
