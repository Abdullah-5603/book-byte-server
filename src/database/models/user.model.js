const { pool } = require("../../config/db");

const User = {
  create: async ({ name, email, contact }) => {
    const [result] = await pool.promise().query(
      'INSERT INTO users (name, email, contact) VALUES (?, ?, ?)',
      [name, email, contact]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await pool.promise().query('SELECT * FROM users');
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.promise().query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  findByEmail: async (email) => {
    const [rows] = await pool.promise().query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  update: async (id, { name, email, contact }) => {
    const [result] = await pool.promise().query(
      'UPDATE users SET name = ?, email = ?, contact = ? WHERE id = ?',
      [name, email, contact, id]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await pool.promise().query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = User;
