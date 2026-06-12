
import { Router } from "express"
// Traigo el middleware que limita las peticiones por IP
import { limiter } from "../middlewares/limiterMiddleware.js"
// Ojo: Trae las funciones del controlador (las creamos en el próximo paso)
import { register, login } from "../controllers/authControllers.js"

const AuthRouter = Router()

// Ruta para crear una cuenta nueva
AuthRouter.post("/register", register)

// Ruta para iniciar sesión (protegida por el limitador de intentos)
AuthRouter.post("/login", limiter, login)

export { AuthRouter }