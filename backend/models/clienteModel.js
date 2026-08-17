const db = require('../config/db');

const Cliente = {
    crear: async (datos) => {
        const { nombre, email, telefono, empresa } = datos;
        const result = await db.query(
            'INSERT INTO clientes (nombre, email, telefono, empresa) VALUES ($1, $2, $3, $4) RETURNING *',
            [nombre, email, telefono || null, empresa || null]
        );
        return result.rows[0];
    },

    obtenerTodos: async () => {
        const result = await db.query('SELECT * FROM clientes ORDER BY id ASC');
        return result.rows;
    },

    obtenerPorId: async (id) => {
        const result = await db.query('SELECT * FROM clientes WHERE id = $1', [id]);
        return result.rows[0] || null;
    },

    actualizar: async (id, datos) => {
        const { nombre, email, telefono, empresa } = datos;
        const result = await db.query(
            'UPDATE clientes SET nombre = $1, email = $2, telefono = $3, empresa = $4 WHERE id = $5 RETURNING *',
            [nombre, email, telefono, empresa, id]
        );
        return result.rows[0] || null;
    },

    eliminar: async (id) => {
        const result = await db.query('DELETE FROM clientes WHERE id = $1 RETURNING id', [id]);
        return result.rowCount > 0;
    }
};

module.exports = Cliente;