import pool from '../config/database.js';

export const existUser = async (id) => {
    const [rows] = await pool.query('SELECT id FROM usuarios WHERE id = ?', [id]);
    return rows[0] || null;
}

export const createUser = async (user) => {
    const { nombre, email, password } = user;
    const [result] = await pool.query(
        'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
        [nombre, email, password]
    );
    return { id: result.insertId, ...user };
}