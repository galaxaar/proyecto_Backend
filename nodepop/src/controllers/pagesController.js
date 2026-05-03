
export async function homepageController(req, res, next) {
    console.log('Session:', req.session);
    res.render('index.html', {
        title: 'Compra y Venta de Artículos de Segunda Mano'
    });
    return;
}