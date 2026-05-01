# Trabajo Práctico: CLI de Gestión de Usuarios

Aplicación de línea de comandos (CLI) desarrollada en Node.js puro (sin frameworks adicionales) para administrar usuarios en una base de datos relacional MySQL.

## 🛠️ Requisitos Previos
* Node.js instalado en el sistema.
* Servidor MySQL local activo (ej. XAMPP, DBeaver, MySQL Workbench).

## 🗄️ Configuración de la Base de Datos
Para inicializar el proyecto, es necesario crear la base de datos y la tabla correspondiente ejecutando el siguiente script SQL:

```sql
CREATE DATABASE trabajo_backend_cli_solange_nieto;
USE trabajo_backend_cli_solange_nieto;

CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    username VARCHAR(255),
    email VARCHAR(255),
    password VARCHAR(255)
);

(Nota: La clave primaria id se genera de forma única y dinámica en el controlador al crear el usuario).

🚀 Instalación y Configuración
Descargar o clonar el repositorio con el código completo.

Abrir la terminal en la carpeta del proyecto e instalar las dependencias:

Bash
npm install
Verificar que las credenciales locales en el archivo config.js coincidan con tu servidor MySQL.

💻 Guía de Uso (Comandos)
La interacción con la aplicación se realiza enviando argumentos directamente por consola mediante process.argv. Todas las operaciones son asíncronas.

Listar todos los usuarios:

Bash
node index.js get
Crear un nuevo usuario:

Bash
node index.js add <username> <email> <password>
⚠️ Validaciones: Todos los campos son obligatorios. El correo electrónico debe tener formato válido y terminar en @gmail.com.

Actualizar un usuario existente:

Bash
node index.js update <username> <email> <password> <id>
Eliminar un usuario:

Bash
node index.js delete <id>
🏗️ Estructura del Proyecto
El código se encuentra modularizado para separar las responsabilidades:

index.js: Punto de entrada de la aplicación y manejo de los argumentos de la terminal.

controllers.js: Contiene toda la lógica de negocio y las funciones del CRUD con manejo de errores.

config.js: Parámetros de conexión a la base de datos.