import app from '../app.js';
import { connectToDB } from '../lib/connectMongoose.js';

// Inicializo mi servidor

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

// Conexion con MongoDB
await connectToDB();

app.listen(PORT, HOST, () => {
  console.log(`Express.js app listening on http://${HOST}:${PORT}`);
});