

import { getUsers, createUser, updateUser, deleteUser } from "./controllers.js"

// add sol solnieto269@gmail.com password123
// agarro lo que se escribe en la consola
const argv = process.argv
// corto los primeros dos elementos que no me sirven
const params = argv.slice(2)
const operacion = params[0] // me guardo la accion (get, add, update, delete)
let resultado

// chequeo qué operación pidieron ejecutar
switch (operacion) {
  case "get":
    resultado = await getUsers()
    break
  case "add":
    // createUser("sol", "solnieto269@gmail.com", "password123")
    // le paso los datos en el orden que vienen en la terminal
    resultado = await createUser(params[1], params[2], params[3])
    break
  case "update":
    // armo el objeto con lo nuevo y el parametro 4 vendria a ser el id
    const updates = { username: params[1], email: params[2], password: params[3] }
    resultado = await updateUser(params[4], updates)
    break
  case "delete":
    resultado = await deleteUser(params[1]) // aca le paso directamente el id
    break
  default:
    resultado = "Operación invalida." // por si tiran cualquier otra cosa que no sea las de arriba
}

const main = () => {
  // imprimo lo que me devuelva el controlador
  console.log(resultado)
}

main()