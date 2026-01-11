const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Karthik@0703",
  database: "job_scheduler"
});

module.exports = db;
