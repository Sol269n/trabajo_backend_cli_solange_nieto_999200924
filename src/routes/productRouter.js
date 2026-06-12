
import { Router } from "express";
// Traigo todas las funciones del controlador de productos
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../controllers/productControllers.js";

const ProductRouter = Router()

// Traer todos los productos
ProductRouter.get("/", getProducts)

// Traer un solo producto usando su ID de MongoDB
ProductRouter.get("/:id", getProduct)

// Crear un producto nuevo
ProductRouter.post("/", createProduct)

// Modificar un producto existente pasándole su ID
ProductRouter.put("/:id", updateProduct)

// Borrar un producto de la base de datos por su ID
ProductRouter.delete("/:id", deleteProduct)

export { ProductRouter }