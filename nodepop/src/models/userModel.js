import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcrypt';
import { MODELS } from "./models.js";

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            index: true
        },
        password: {
            type: String,
            required: true,
            select: false,
        }
    },
    {
        timestamps: true,
    }
);

//Creación del hash para metodo de autenticación
userSchema.statics.hashPassword = (newHashPassword) => {
    return bcrypt.hash(newHashPassword, 7);
}

//Comparación de hash (ya creados)
userSchema.methods.comparePassword = function(hashedPassword) {
    return bcrypt.compare(hashedPassword, this.password);
}



export const User = mongoose.models.User || mongoose.model(MODELS.USER, userSchema);