import express from 'express';
import { homepageController } from '../controllers/pagesController.js';
import { Product } from '../models/productModel.js';

export const pagesRouter = express.Router();

pagesRouter.get('/', homepageController);


