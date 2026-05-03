import express from 'express';
import morgan from 'morgan';
import ejs from 'ejs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { pagesRouter } from './routes/pagesRouter.js';
import { authRouter } from './routes/authRouter.js';
import { sessionInViews, sessionMiddleware, guard } from './middlewares/authMiddleware.js';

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



// Evaluamos si el contenido es HTML
app.use((req, res, next) => {
    const renderHtml = res.locals.html;
    if(!renderHtml) {
        next();
        return;
    }
    const title = res.locals.title || 'Nodepop';
    
})










export default app;