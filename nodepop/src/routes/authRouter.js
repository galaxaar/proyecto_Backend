import express from 'express';
import { loginController,loginActionController, logoutActionController } from '../controllers/authController.js';

export const authRouter = new express.Router();

authRouter.get('/login', loginController);

authRouter.post('/login', loginActionController);

authRouter.get('/logout', logoutActionController);