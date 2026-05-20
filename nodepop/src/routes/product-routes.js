import express from 'express';
import { newProductPageController, createProductController, productsPageController, productDetailPageController, editProductController, deleteProductController } from '../controllers/product-controller.js';
import { guard } from '../middlewares/auth-middleware.js';

export const productsRouter = express.Router();

productsRouter.get('/new', guard, newProductPageController);
productsRouter.post('/', guard, createProductController);

productsRouter.get('/', guard, productsPageController);
productsRouter.get('/:productId', guard, productDetailPageController);

productsRouter.post('/edit/:productId', guard, editProductController);


productsRouter.delete('/delete/:productId', guard, deleteProductController); 
