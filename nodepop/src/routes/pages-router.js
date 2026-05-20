import express from 'express';
import { homepageController } from '../controllers/pages-controller.js';

export const pagesRouter = express.Router();

pagesRouter.get('/', homepageController);



