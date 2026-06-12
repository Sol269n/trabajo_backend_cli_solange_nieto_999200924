
import { User } from "../models/UserModel.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { config } from "dotenv"
config()

const register = async (req, res) => {
  try {
    const { body } = req
    const { password, username, email } = body

    // 1. Me fijo si el email ya existe en la base de datos de Mongo
    const foundUser = await User.findOne({ email })
    if (foundUser) {
      return res.status(409).json({ success: false, error: "Conflict, user already exists" })
    }

    // 2. Valido que la contraseña cumpla con mayúscula, número y carácter especial
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-]).{8,}$/
    if (!regex.test(password)) {
      return res.status(400).json({ success: false, error: "Invalid password. It must contain at least 8 characters, one uppercase letter, one number, and one special character." })
    }

    // 3. Encripto la contraseña (hashing) para que nadie pueda verla pura en la BD
    const hashPassword = await bcrypt.hash(password, 10)

    // 4. Creo y guardo el nuevo usuario en MongoDB con la clave encriptada
    const newUser = await User.create({
      username,
      email,
      password: hashPassword,
    })
    newUser.save()

    // Oculto el password antes de responderle al cliente
    const publicDataUser = {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      createdAt: newUser.createdAt,
      updatedAt: newUser.updatedAt
    }

    res.json({
      success: true,
      data: publicDataUser,
      message: "User registered successfully"
    })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error registering user" })
  }
}

const login = async (req, res) => {
  try {
    const { body } = req
    const { email, password } = body

    if (!email || !password) {
      return res.status(401).json({ success: false, error: "Unauthorized" })
    }

    // 1. Busco si existe el usuario por su email
    const foundUser = await User.findOne({ email })
    if (!foundUser) {
      return res.status(403).json({ success: false, error: "Unauthorized" })
    }

    // 2. Comparo la contraseña que ingresó con el hash guardado en la BD
    const isValid = await bcrypt.compare(password, foundUser.password)
    if (!isValid) {
      return res.status(403).json({ success: false, error: "Unauthorized" })
    }

    // 3. Si todo coincide, armo el payload y le firmo un TOKEN JWT válido por 1 hora
    const payload = { id: foundUser._id, username: foundUser.username, email: foundUser.email }
    const secretKey = process.env.JWT_SECRET
    const token = jwt.sign(payload, secretKey, { expiresIn: "1h" })

    res.json({ success: true, data: { token }, message: "Login successful" })
  } catch (error) {
    res.status(500).json({ success: false, error: "Error logging in" })
  }
}

export { register, login }