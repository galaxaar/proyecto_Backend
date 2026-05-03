import mongoose from 'mongoose';

const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017';

export async function connectToDB() {
    const mongooseInstance = await mongoose.connect(MONGODB_URL, {dbName: process.env.DB_NAME || 'nodepop'});
    return mongooseInstance.connection;
};
