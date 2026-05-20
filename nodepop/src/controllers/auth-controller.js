import { User } from '../models/user-model.js';

export async function loginController(req, res, next) {
    res.render('login.html', {
        title: 'Inicia Sesión',
        errorMessage: '',
        values: {}
    });
}

export async function loginActionController(req, res, next) {
    // Redirección para el usuario
    const redirectUrl = req.query.redirect;
        if(
            !req.body.email || req.body.email === '' || !req.body.password || req.body.password === ''
        ) {
            //Si no hay email o está vacio, lo mismo para password entonces..
            const errorMessage = 'El usuario y contraseña son obligatorios';
            res.render('login.html',{
                title: 'Inicia Sesión',
                errorMessage: errorMessage,
                values: {
                    email: req.body.email
                }
            });
            return;
        }

        const user = await User.findOne({ email: req.body.email })
        .select('+password') 
        

        // Verifico al usuario
        if ( //si el usuario no existe o si la comparación de hash no es correcta
            !user || !(await user.comparePassword(req.body.password))
        ) {
            const errorMessage = 'Credenciales invalidas';
            res.render('login.html', {
                title: 'Inicia Sesión',
                errorMessage: errorMessage,
                values: {
                    email: req.body.email,
                }
            });
            return;
        }

        // Vinculando user.id con req.session
        req.session.userId = user._id.toString(); //probando, me da un objeto asi que lo convierto a string

        // Una vez loggeado enviamos a la url pedida o al home
        res.redirect(redirectUrl || '/');
}

export function logoutActionController(req, res, next) {
    req.session.regenerate((err)=> {
        if (err) {
            next(err);
            return;
        }
        res.redirect('/')
    });
}