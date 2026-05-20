import { getProducts } from "../data/products-repository.js";

export async function homepageController(req, res, next) {
    try { 
        const { tag, price, name, skip, limit, sort } = req.query;

        const queryFilters = {};
        if (tag) queryFilters.tag = tag;
        if (name) queryFilters.name = new RegExp('^' + name, 'i');
        if (price) {
            const [min, max] = price.split('-'); // divido el texto escrito como rango de precio en un array de 2 elementos 
            queryFilters.price = {}; //lo guardo en un objeto vacio
            if (min) queryFilters.price.$gte = Number(min); //gte (greater than or equal) y convierto el min (string a Number)
            if (max) queryFilters.price.$lte = Number(max); //lte (less than or equal)
        }

        const options = {
            skip: Number(skip) || 0,
            limit: Number(limit) || 10,
            sort: sort || '-createdAt' // (-)createdAt = mostramos primero lo mas nuevo 
        };

        const products = await getProducts(queryFilters, options);
        res.render('index.html', {
            title: 'Compra y vende artículos de segunda mano',
            products: products,
            query: req.query
        });
    } catch(err) {
        next(err);
    }
}