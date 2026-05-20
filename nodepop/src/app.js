import express from 'express';
import morgan from 'morgan';
import ejs from 'ejs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { pagesRouter } from './routes/pages-router.js';
import { authRouter } from './routes/auth-router.js';
import { sessionInViews, sessionMiddleware, guard } from './middlewares/auth-middleware.js';
import { productsRouter } from './routes/product-routes.js';

const app = express();
const appDir = dirname(fileURLToPath(import.meta.url)); //directorio de mi propia app

// Global Middlewares

app.use(express.urlencoded({extended: true}));
app.use(express.static(join(appDir, '../public')));
app.use(morgan('tiny'));


// Configuración EJS
app.set('view engine', 'html');
app.engine('html', ejs.renderFile);
app.set('views', join(appDir, 'views'));

//Authentication Middlewares
app.use(sessionMiddleware);
app.use(sessionInViews);


// Routes
app.use ('/', pagesRouter);
app.use('/', authRouter);
app.use('/products', guard, productsRouter);



//handler 404pro
app.use((req, res, next) => {
    res.status(404).render('error.html', {
        title: 'Página no encontrada',
        error: {
            status: 404,
            message: 'La página que buscas no existe'
        }
    });
});

//errores generales
app.use((err, req, res, next) => {
    res.status(err.status || 500).render('error.html', {
        title: 'Error',
        error: {
            status: err.status || 500,
            message: err.message
        }
    });
});

export default app;