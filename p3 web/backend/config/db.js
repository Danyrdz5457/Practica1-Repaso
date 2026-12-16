const mysql = require("mysql2/promise");
const conexion = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "gestion_escolar",
  port :"3306"
});
module.exports = conexion;