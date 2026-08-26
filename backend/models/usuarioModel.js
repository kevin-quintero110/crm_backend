const db = require('../config/db');

const Usuario = {
    crear: async (datos) => {
        const { nombre, email, password } = datos;
        const result = await db.query(
            'INSERT INTO usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING id, nombre, email',
            [nombre, email, password]
        );
        return result.rows[0];
    },

    buscarPorEmail: async (email) => {
        const result = await db.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        return result.rows[0] || null;
    }
};

module.exports = Usuario;