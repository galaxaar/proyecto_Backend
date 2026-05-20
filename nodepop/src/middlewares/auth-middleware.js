import session from 'express-session';
import ConnectMongo from 'connect-mongo';

//Inactividad de la cookie
const INACTIVITY_LIMIT = 1000 * 60 * 60 * 24 * 3;

// Guard 

export function guard (req, res, next) {
    //r Redirección a la url que el usuario queria ir
    const redirectUrl = '/login?redirect=' + encodeURIComponent(req.originalUrl);

    if(!req.session.userId) {
        // si hay usuario redirigimos a la solicitada
        res.redirect(redirectUrl)
        return;
    }
    next();
}

// Middleware para sesiones (creación)
export const sessionMiddleware = session(
    {
        name: 'Nodepop',
        secret: process.env.SESSION_CODE || 'code',
        saveUninitialized: true,
        resave: true,
        cookie: {
            maxAge: INACTIVITY_LIMIT,
        },
        //vinculación con base de datos (connect-mongo)
        store: ConnectMongo.create({
            mongoUrl: process.env.MONGODB_URL || 'mongodb://localhost:27017',
        })
    }
);

export function sessionInViews(req, res, next) {
    res.locals.session = req.session,
    next(); 
}