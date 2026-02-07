import db from "../config/config.js"
import mysql from "mysql2/promise"

const pool = mysql.createPool(db.db);

console.log("Pool criada com suceso.")

export default pool;