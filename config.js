import mysql from "mysql2/promise"

// configuro la conexion a mi base de datos local
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", //vacio porque en local no uso clave
  database: "trabajo_backend_cli_solange_nieto", 
  waitForConnections: true,
  connectionLimit: 10
})

export { db }