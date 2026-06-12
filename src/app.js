
import express from 'express'
// Traigo la conexión que armamos en tu config
import { connectDb } from './config/mongoDbConnection.js';
import { ProductRouter } from './routes/productRouter.js';
import { AuthRouter } from './routes/authRouter.js';
import { authMiddleware } from './middlewares/authMiddleware.js';
import cors from "cors"
import { config } from 'dotenv';
// Levanto mis variables del archivo .env
config()

const entorno = "dev"
let PORT = 3000

if (entorno === "dev") {
  PORT = process.env.PORT
}

const server = express()
// Para que el servidor entienda formato JSON
server.use(express.json())
// Para que React se pueda conectar después sin bloqueos
server.use(cors())

// Ruta de bienvenida para testear rápido si el servidor anda
server.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API REST con Express y MongoDB"
  })
})

// Rutas protegidas y públicas de la API
server.use("/products", authMiddleware, ProductRouter)
server.use("/auth", AuthRouter)

// Prendo el servidor y me conecto a MongoDB Atlas en la nube
server.listen(PORT, () => {
  connectDb()
  console.log(`✅ Servidor en escucha por el puerto http://localhost:${PORT}`)
})

export { server }