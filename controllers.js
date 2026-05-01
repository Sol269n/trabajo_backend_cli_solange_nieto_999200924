import { db } from "./config.js"

// traigo todos los usuarios de la tabla
const getUsers = async () => {
  const q = `SELECT * FROM users`
  const [response] = await db.query(q)
  return response
}

// declaración de función -> enseñarle a la pc lo que tiene que hacer
const createUser = async (username, email, password) => {
  // VALIDAR que vengan todos los datos
  if (!username || !email || !password) {
    return "Data invalida, necesitas enviar username, email y password para registrar un usuario."
  }

  // filtro para que solo pase si es gmail
  if (!email.endsWith("@gmail.com")) {
    return "El correo electrónico debería terminar en gmail.com"
  }

  const q = `INSERT INTO users (id, username, email, password) VALUES (?,?,?,?)`

  // el id lo genero con crypto para que sea unico
  const [response] = await db.query(q, [crypto.randomUUID(), username, email, password])

  if (response.serverStatus === 2) {
    return "Usuario creado con éxito."
  }
}

// actualizo, pero pido el id si o si para no actualizar a cualquiera
const updateUser = async (id, updates) => {
  if (!id) {
    return "ID requerido"
  }

  const q = `UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?`
  
  // separo los datos que me llegan
  const { username, email, password } = updates;
  const [response] = await db.query(q, [username, email, password, id])

  if (response.affectedRows === 0) {
    return "Usuario no encontrado";
  }
  return "Usuario actualizado exitosamente";
}

// borro filtrando por el id que le paso
const deleteUser = async (id) => {
  const q = `DELETE from users WHERE id = ?;`
  const [response] = await db.query(q, [id]);

  if (response.serverStatus === 2) {
    return "Usuario/s eliminado/s"
  }
}

export { getUsers, createUser, updateUser, deleteUser }