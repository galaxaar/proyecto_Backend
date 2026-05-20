import readLine from 'node:readline';
import { connectToDB } from '../lib/connectMongoose.js';
import { Product } from '../models/product-model.js';
import { User } from '../models/user-model.js';


//Conexion con Mongo DB

async function seedStarter() {
    try {
        console.log('Starting NodepopSeed...');
        // · Conexión 
        const connection = await connectToDB();
        console.log(`Connected to MongoDB: ${connection.name}`);

        // · Confirmación
        // 1) Creando el interfaz de pregunta
        const read = readLine.createInterface({
            input: process.stdin, //lo que se escribe
            output: process.stdout //lo que devuelve
        });

        //2) Hacemos la pregunta al usuario
        const userAnswer = await new Promise((resolve) => {
            read.question('(!) WARNING (!) This action will ERASE all the data. Confirm? (yes/no): ', (ans) => {
                read.close(); //cerramos interfaz despues de responder
                resolve(ans.toLowerCase()); //normalizo para evitar problemas
            });
        });

        //3) Evaluamos respuesta

        if (userAnswer !== 'yes' && userAnswer !== 'si') {
            console.log('Operation cancelled. No changes were made.');
            await connection.close();
            process.exit(0); // cerramos y salimos del proceso
        }
        // si la respuesta es YES...borramos y cargamos nuevamente
        console.log('Deleting and restoring data...')
        await exampleUsers();
        await exampleProducts();

        console.log('Seed process finished successfully!!');
        await connection.close();
        process.exit(0);
    } catch (err) {
        console.error('An error has ocurred during the process:', err);
        process.exit(1)
    }
}

//-----------------------------------

// · Creación de usuarios de ejemplo 

async function exampleUsers() {
    // Creo 2 instancias del modelo User
    const USERS = [
        {
            name: 'Toni Mes',
            email: 'example@email.com',
            password: await User.hashPassword('5678')
        },
        {
            name: 'Juana Ball',
            email: 'examp@email.com',
            password: await User.hashPassword('1234')
        }
    ];

    // Limpieza de mi ``base de datos´´
    const userCleanUp = await User.deleteMany({}); //quiero que borre todos
    console.log(`· Succesfully erased [${userCleanUp.deletedCount}] users`);

    // Re-inserción de los usuarios
    const insertedUsers = await User.insertMany(USERS); // meto todos
    console.log(`  · Inserted [${insertedUsers.length}] users`);
}

//--------------------------------------------


// · Creación del producto seed
async function exampleProducts() {

    // Utilizo los usuarios seed
    // Busco con una array de promesas ya q resuelve + rapido que promesas individuales
    const [tm, jb] = await Promise.all([
        User.findOne({ email: 'example@email.com' }),
        User.findOne({ email: 'examp@email.com' })
    ])
    // Creo instancias del modelo producto en memoria
    const PRODUCTS = [
        {
            name: 'Kindle e-book',
            owner: jb._id,
            price: 85,
            tags: ['lifestyle']
        },
        {
            name: 'Monitor HP 24"',
            owner: tm._id,
            price: 120,
            tags: ['work']
        }
    ];

    // Limpieza de mi ``base de datos´´
    const productCleanUp = await Product.deleteMany({}); //todos
    console.log(`· Succesfully erased [${productCleanUp.deletedCount}] products`)

    // Re-inserción de los productos
    const insertedProducts = await Product.insertMany(PRODUCTS);
    console.log(`  · Inserted [${insertedProducts.length}] products`);
}


// Ejecuto el script
seedStarter().catch(err => console.error(err));