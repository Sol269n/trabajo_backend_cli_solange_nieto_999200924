
import { Product } from "../models/ProductModel.js";

const getProducts = async (req, res) => {
  try {
    // Agarro el usuario que se logueó desde el token
    const userLogged = req.userLogged
    // Busco en Mongo solo los productos que tengan el userId de este usuario
    const filterProducts = await Product.find({ userId: userLogged.id }, { userId: 0 })
    
    res.json({
      success: true,
      data: filterProducts,
      message: "Products fetched successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error fetching products" })
  }
}

const getProduct = async (req, res) => {
  try {
    const id = req.params.id
    // Busco un solo producto por su ID único de Mongo
    const foundProduct = await Product.findById(id, { userId: 0 })
    if (!foundProduct) res.status(404).json({ error: "Not found" })
    res.json(foundProduct)
  } catch (error) {
    res.status(400).json({ error: "Invalid ID format" })
  }
}

const createProduct = async (req, res) => {
  try {
    const body = req.body
    const userLogged = req.userLogged

    // Creo el producto asignándole automáticamente el dueño (userId)
    const newProduct = await Product.create({
      name: body.name,
      price: body.price,
      category: body.category,
      stock: body.stock,
      available: body.stock > 0, // Si el stock es mayor a 0, queda disponible
      userId: userLogged.id
    })

    newProduct.save()

    // Saco el userId del objeto para no mostrárselo al cliente en la respuesta
    const { userId, ...publicDataProduct } = newProduct.toObject()

    res.json({
      success: true,
      data: publicDataProduct,
      message: "Product created successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error creating product" })
  }
}

const updateProduct = async (req, res) => {
  try {
    const id = req.params.id
    const body = req.body

    // Busco por ID y actualizo los datos, recalculando si tiene stock disponible
    const updatedProduct = await Product.findByIdAndUpdate(id, { ...body, available: body.stock > 0 }, { new: true, projection: { userId: 0 } })

    if (!updatedProduct) {
      return res.status(404).json({ success: false, error: "Product not found" })
    }

    res.json({
      success: true,
      data: updatedProduct,
      message: "Product updated successfully"
    })
  } catch (error) {
    res.status(400).json({ success: false, error: "Invalid ID format" })
  }
}

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    // Busco el producto por ID y lo borro de la base de datos
    const deletedProduct = await Product.findByIdAndDelete(id)

    if (!deletedProduct) {
      return res.status(404).json({ success: false, error: "Product not found" })
    }

    const product = deletedProduct.toObject()
    delete product.userId

    res.json({ success: true, data: product, message: "Product deleted successfully" })
  } catch (error) {
    res.status(400).json({ success: false, error: "Invalid ID format" })
  }
}

export { getProducts, getProduct, createProduct, updateProduct, deleteProduct }
