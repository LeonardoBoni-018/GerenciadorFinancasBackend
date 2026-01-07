import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "financas",
});

db.connect((err) => {
  if (err) {
    console.log("Erro ao conectar ao banco:", err);
  } else {
    console.log("Conectado ao MySQL!");
  }
});
