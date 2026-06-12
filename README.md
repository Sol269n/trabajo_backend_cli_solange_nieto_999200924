# Servidor Express + MongoDB Atlas (Arquitectura MVC con Autenticación JWT)

Este proyecto es un servidor backend modular desarrollado con **Node.js** y **Express**, conectado a una base de datos **MongoDB Atlas** a través de **Mongoose**. Implementa seguridad mediante encriptación de contraseñas con **Bcrypt** y protección de rutas privadas utilizando **JSON Web Tokens (JWT)**, garantizando que cada usuario gestione únicamente sus propios datos.

---

## 🛠️ Tecnologías Utilizadas
- **Node.js** & **Express** (Servidor HTTP base)
- **Mongoose** & **MongoDB Atlas** (Base de datos NoSQL en la nube)
- **jsonwebtoken (JWT)** (Generación y validación de tokens de sesión)
- **bcryptjs** (Hasheo seguro de contraseñas)
- **express-rate-limit** (Middleware contra ataques de fuerza bruta)
- **cors** & **dotenv**

---

## 📂 Estructura del Proyecto (MVC)
```text
src/
├── config/
│   └── mongoDbConnection.js   # Conexión limpia a la BD en la nube
├── controllers/
│   ├── authControllers.js     # Lógica de Registro y Login
│   └── productControllers.js  # CRUD de la entidad protegida
├── middlewares/
│   ├── authMiddleware.js      # Validación del Token JWT (Candado)
│   └── limiterMiddleware.js   # Control de flujo e intentos de peticiones
├── models/
│   ├── UserModel.js           # Esquema Mongoose de Usuarios
│   └── ProductModel.js        # Esquema Mongoose de Productos
├── routes/
│   ├── authRouter.js          # Enrutador para autenticación
│   └── productRouter.js       # Enrutador protegido para Productos
└── app.js                     # Inicialización del servidor Express
🚀 Instalación y Ejecución
Clonar o descargar la carpeta del proyecto en tu computadora.

Abrir la terminal en la raíz del proyecto e instalar las dependencias con:

Bash
npm install
Crear un archivo llamado .env en la raíz (basándote en el archivo de plantilla .env.example) y configurar tus credenciales reales:

Fragmento de código
PORT=3000
JWT_SECRET=tu_clave_secreta_utn_2026
URI_DB=tu_enlace_real_de_mongodb_atlas
Levantar el servidor en modo desarrollo utilizando el script con soporte --watch:

Bash
npm run dev
🌐 Documentación de Endpoints (Ejemplos de Requests)
🔑 1. Autenticación (Públicos)
POST http://localhost:3000/auth/register

Body (JSON):

JSON
{
  "username": "solange_nieto",
  "email": "solange@example.com",
  "password": "Password123!"
}
POST http://localhost:3000/auth/login

Body (JSON):

JSON
{
  "email": "solange@example.com",
  "password": "Password123!"
}
Respuesta: Devuelve un token en formato String que debés guardar para las rutas privadas.

🔒 2. Entidad Protegida: Productos (Privados)
⚠️ Nota Importante: Para consumir estos endpoints se debe incluir en los Headers de la petición el token obtenido en el login:

Authorization: Bearer <TU_TOKEN_JWT>

GET http://localhost:3000/products

Lista únicamente los productos asociados al ID del usuario autenticado.

POST http://localhost:3000/products

Body (JSON):

JSON
{
  "name": "Teclado Mecánico RGB",
  "price": 45000,
  "category": "Periféricos",
  "stock": 12
}
PUT http://localhost:3000/products/:id

Modifica el producto enviado por parámetro si corresponde al usuario logueado.

DELETE http://localhost:3000/products/:id

Elimina el producto de la base de datos si su userId coincide con el del token.

🧪 Pruebas de la API
Se incluye la configuración de rutas lista para ser importada y testeada en herramientas cliente como Postman o Thunder Client, simulando el flujo completo de registro, login, inyección automática de cabeceras de autorización y manipulación del CRUD de la base de datos.# trabajo_backend_servidor_solange_nieto_999200924
