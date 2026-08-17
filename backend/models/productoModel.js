const db = require('../config/db');

const Producto = {
    crear: async (datos) => {
        const { nombre, precio, imagen } = datos;
        const result = await db.query(
            'INSERT INTO productos (nombre, precio, imagen) VALUES ($1, $2, $3) RETURNING *',
            [nombre, precio, imagen || null]
        );
        return result.rows[0];
    },

    obtenerTodos: async () => {
        const result = await db.query('SELECT * FROM productos ORDER BY id ASC');
        return result.rows;
    },

    obtenerPorId: async (id) => {
        const result = await db.query('SELECT * FROM productos WHERE id = $1', [id]);
        return result.rows[0] || null;
    },

    actualizar: async (id, datos) => {
        const { nombre, precio, imagen } = datos;
        const result = await db.query(
            'UPDATE productos SET nombre = $1, precio = $2, imagen = $3 WHERE id = $4 RETURNING *',
            [nombre, precio, imagen, id]
        );
        return result.rows[0] || null;
    },

    eliminar: async (id) => {
        const result = await db.query('DELETE FROM productos WHERE id = $1 RETURNING id', [id]);
        return result.rowCount > 0;
    },

    buscar: async (query) => {
        const result = await db.query(
            'SELECT * FROM productos WHERE nombre ILIKE $1',
            [`%${query}%`]
        );
        return result.rows;
    }
};

module.exports = Producto;