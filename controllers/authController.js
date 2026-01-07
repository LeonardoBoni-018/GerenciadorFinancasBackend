import { db } from "../database/connection.js";

export const register = (req, res) => {
  const { nome, email, telefone, cidade, senha } = req.body;

  if (!nome || !email || !senha) {
    return res
      .status(400)
      .json({ message: "Campos obrigatórios faltando: nome, email, senha" });
  }

  db.query(
    "INSERT INTO usuarios (nome, email, telefone, cidade, senha) VALUES (?,?,?,?,?)",
    [nome, email, telefone || null, cidade || null, senha],
    (err) => {
      if (err) {
        console.error("Erro no INSERT usuarios:", err);
        return res
          .status(500)
          .json({ message: "Erro ao registrar", error: err?.message || err });
      }
      res.status(201).json({ message: "Usuário registrado!" });
    }
  );
};

export const login = (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ message: "Email e senha são obrigatórios" });
  }

  db.query(
    "SELECT * FROM usuarios WHERE email = ? AND senha = ?",
    [email, senha],
    (err, result) => {
      if (err) {
        console.error("Erro no SELECT usuarios:", err);
        return res
          .status(500)
          .json({ message: "Erro ao logar", error: err?.message || err });
      }
      if (!result || result.length === 0) {
        return res.status(401).json({ message: "Credenciais inválidas" });
      }

      res.status(200).json({ message: "Login OK", user: result[0] });
    }
  );
};

export const updateProfile = (req, res) => {
  const { id } = req.params;
  const { nome, email, telefone, cidade } = req.body;

  if (!id) {
    return res.status(400).json({ message: "ID do usuário é obrigatório" });
  }

  if (!nome || !email) {
    return res.status(400).json({ message: "Nome e email são obrigatórios" });
  }

  db.query(
    "UPDATE usuarios SET nome = ?, email = ?, telefone = ?, cidade = ? WHERE id = ?",
    [nome, email, telefone || null, cidade || null, id],
    (err, result) => {
      if (err) {
        console.error("Erro no UPDATE usuarios:", err);
        return res
          .status(500)
          .json({
            message: "Erro ao atualizar perfil",
            error: err?.message || err,
          });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Usuário não encontrado" });
      }

      db.query(
        "SELECT id, nome, email, telefone, cidade, criadoEm FROM usuarios WHERE id = ?",
        [id],
        (err2, rows) => {
          if (err2) {
            console.error("Erro ao buscar usuário atualizado:", err2);
            return res
              .status(500)
              .json({
                message: "Perfil atualizado, mas erro ao buscar dados",
                error: err2?.message || err2,
              });
          }

          return res
            .status(200)
            .json({ message: "Perfil atualizado", user: rows[0] });
        }
      );
    }
  );
};
