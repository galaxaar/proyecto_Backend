import { addNewProduct, updateProduct, deleteProduct, getProducts, getProductsByUser, getProductById } from "../data/products-repository.js";

export async function newProductPageController(req, res, next) {
    const title = 'Añadir un producto';
    res.render('product-detail.html',{
        title: title,
        errorMessage: null,
        values: {}
    });
}

export async function createProductController(req, res, next) {
    const title = 'Añadir un producto';
    const userId = req.session.userId;

    if (!req.body.name || req.body.name === '' || !req.body.price || req.body.price === '') {
        const errorMessage = '* Los campos son obligatorios';
        res.render('product-detail.html', {
            title: title,
            errorMessage: errorMessage
        });
        return;
    }

    if (Number(req.body.price) <= 0) {
        const errorMessage = '* El precio debe ser mayor que 0';
        res.render('product-detail.html', {
            title: title,
            errorMessage: errorMessage,
            values: req.body
        });
        return;
    }

    const newProduct = {
        name: req.body.name,
        price: req.body.price,
        tags: req.body.tags,
        owner: userId,
    };
    const createdProduct = await addNewProduct(newProduct);
    console.log(newProduct);
    res.redirect('/products');
}

export async function productsPageController(req, res, next) {
    const title = 'Tus productos';
    try {
        const { tag, price, name, skip, limit, sort } = req.query;
        const userId = req.session.userId;

        const queryFilters = {};

        if (tag) {
            queryFilters.tags = tag
        }
        if (name) {
            queryFilters.name = new RegExp('^' + name, 'i');
        }
        if (price) {
            const [min, max] = price.split('-');
            queryFilters.price = {};
            if (min) queryFilters.price.$gte = Number(min);
            if (max) queryFilters.price.$lte = Number(max);
        }

        const options = {
            skip: Number(skip) || 0,
            limit: Number(limit) || 10,
            sort: sort || '-createdAt'
        };
        const products = await getProductsByUser(userId, queryFilters, options);
        res.render('products.html', {
            title: title,
            products: products,
            query: req.query
        });
    } catch (err) {
        next(err);
    }
}

export async function productDetailPageController(req, res, next) {
    const productId = req.params.productId;
    const userId = req.session.userId;
    const title = 'Detalle del producto';
        
    const product = await getProductById(productId);

    if (!product) {
            next()
            return;
    }

    const isOwner = product.owner.toString() === userId;

    res.render('product-detail.html', {
        title: title,
        errorMessage: null,
        isOwner: isOwner,
        values: {
            _id: isOwner ? product._id : null, //solo mostraos el id si es el dueño
            name: product.name,
            price: product.price,
            tags: product.tags
        }
    });
}

export async function editProductController(req, res, next) {
    const productId = req.params.productId;
    const userId = req.session.userId;
    const title = 'Editar producto';

    const product = await getProductById(productId);

        if(!product) {
            next();
            return;
        }

        if(!req.body.name || req.body.name === '' || !req.body.price || req.body.price === '') {
            const errorMessage = '* Los campos son obligatorios';
            res.render('product-detail.html' , {
                title: title,
                errorMessage: errorMessage,
                values: {
                    _id: product._id,
                    ...req.body
                }
            });
            return;
        }
        await updateProduct(productId, userId, {
            name: req.body.name,
            price: req.body.price,
            tags: req.body.tags
        });

        res.redirect('/');
}

export async function deleteProductController(req, res, next) {
    const productId = req.params.productId;

    const product = await getProductById(productId);

    if(!product) {
        next();
        return;
    }

    const result = await deleteProduct(productId);
    res.json(result);
} 
