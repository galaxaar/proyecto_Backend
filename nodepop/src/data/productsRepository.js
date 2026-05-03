import { Product } from "../models/productModel.js";

const COLLECTION = 'products';

export async function getProducts() {
    const result = Product.find({})
    return result;
    
}

// Filtro los productos de un usuario en concreto

export async function getProductsByUser(userId) {
    return Product.find({
        owner: userId
    });
}

// Busco UN producto de un usuario en concreto 

export async function getSingleProduct(_id) {
    const product = await Product.findById(_id);
    return product;
}