import mongoose, { Schema } from "mongoose";
import { MODELS } from './models.js';

const productSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            index: true
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: MODELS.USER,
            required: true
        },
        price: {
            type: Number,
            required: true,
            index: true
        },
        tags: {
            type: [String],
            enum: ['work', 'lifestyle', 'motor', 'mobile'],
            index: true
        }
    },
    {
        timestamps: true,
    }
);


export const Product = mongoose.models.Product || mongoose.model(MODELS.PRODUCT, productSchema);