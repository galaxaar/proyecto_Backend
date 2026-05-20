import { Product } from "../models/product-model.js";

const COLLECTION = 'products';

export async function getProducts(queryFilters = {}, options = {}) {
    return Product.find(queryFilters)
    .skip(options.skip || 0)
    .limit(options.limit || 10)
    .sort(options.sort || '-createdAt');
    
    
}

// Filtro los productos de un usuario en concreto

export async function getProductsByUser(userId, queryFilters = {}, options = {}) {
    const filtered = {owner: userId, ...queryFilters };
    return Product.find(filtered)
    .skip(options.skip)
    .limit(options.limit)
    .sort(options.sort)
}

//  busqueda por ID unicamente

export async function getProductById(_id) {
    return Product.findById(_id);
}

// Busco UN producto de un usuario en concreto 

export async function getSingleProduct(_id) {
    const product = await Product.findById(_id);
    return product;
}

export async function addNewProduct(product) {
    const newProduct = new Product(product);
    await newProduct.save();
    return newProduct;
}

export async function updateProduct(productId, ownerId, updatedProduct) {
    const product = await Product.findOneAndUpdate(
        {
            _id: productId,
            owner: ownerId
        },
        {
            $set: {
                name: updatedProduct.name,
                price: updatedProduct.price,
                tags: updatedProduct.tags
            }
        }
    );
    return product;
}

export async function deleteProduct(productId) {
    const deletedProduct = await Product.findByIdAndDelete(productId);
    return deletedProduct;
}