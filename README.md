# Nodepop

Aplicación web de compraventa de artículos de segunda mano desarrollada como práctica del módulo de Backend con Node.js.

## Tecnologías utilizadas

- Node.js + Express
- MongoDB + Mongoose
- EJS (Server Side Rendering)
- Bootstrap 5
- express-session + connect-mongo
- bcrypt

## Requisitos previos

- Node.js v18 o superior
- Cuenta en MongoDB Atlas 

## Instalación

Clona el repositorio e instala las dependencias en el siguiente orden:

```bash
1. git clone 
2. cd nodepop
3. npm install
```
## Configuración

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:
PORT=3000
HOST=127.0.0.1
MONGODB_URL=(Aqui inserta tu connection string de MongoDB Atlas)
SESSION_CODE=tu_secreto_aqui(para firmar y cifrar las cookies de sesión)

## Inicializar la base de datos

Ejecuta el script de seed para cargar usuarios y productos de ejemplo:

```bash
npm run init:seed
```

⚠️ Este comando borrará todos los datos existentes antes de cargar los datos de ejemplo.

Usuarios de ejemplo creados:
|       Email       | Contraseña |
| example@email.com |    5678    |
| examp@email.com   |    1234    |


## Arrancar el servidor

```bash
npm run dev
```

La aplicación estará disponible en `http://127.0.0.1:3000`


## Funcionalidades

### Públicas 
- Listado de todos los productos con filtros por nombre, tag y rango de precio
- Paginación del listado
- Ordenación por nombre y rangi de precio

### Privadas (requieren login)
- Ver mis productos — listado de los productos del usuario autenticado
- Crear producto — formulario con nombre, precio y tags ('work', 'lifestyle', 'motor', 'mobile')
- Editar producto — modificar los datos de un producto propio
- Eliminar producto — borrar un producto propio 

### Autenticación
- Inicio y cierre de sesión
- Cada usuario solo puede ver, editar y eliminar sus propios productos
## Despliegue

- **Ejercicio 1 (Nodepop):** http://galaxar-nodepop.duckdns.org
- **Archivo estático servido por Nginx:** http://galaxar-nodepop.duckdns.org/iconNodepop.webp
  (incluye la cabecera `X-Owner: galaxaar`)
- **Ejercicio 2 (React, acceso por IP):** http://44.217.28.169

### Arquitectura
- AWS EC2 (Ubuntu) con Elastic IP.
- Ejercicio 1: Node 22 (NVM) con usuario sin privilegios, Supervisor (arranque y
  reinicio automáticos) y Nginx como proxy inverso; los estáticos los sirve Nginx.
- Ejercicio 2: Nginx sirve el build de React (con `try_files`) y hace proxy de
  `/api`, `/auth` y `/upload` al backend sparrest, que corre en Docker.

### Usuarios de prueba
- Nodepop (Ejercicio 1): example@email.com / 5678
- React (Ejercicio 2): prueba / prueba1234

### Configuración
Ver la carpeta `deploy/`.
