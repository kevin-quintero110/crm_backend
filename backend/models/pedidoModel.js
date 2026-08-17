const db = require('../config/db');

const Pedido = {
    crear: async (datos) => {
        const { clienteId, total, items } = datos;
        
        // Insertar pedido
        const resultPedido = await db.query(
            'INSERT INTO pedidos (cliente_id, total) VALUES ($1, $2) RETURNING *',
            [clienteId, total]
        );
        const pedido = resultPedido.rows[0];

        // Insertar items
        for (const item of items) {
            await db.query(
                'INSERT INTO pedidos_productos (pedido_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)',
                [pedido.id, item.productoId, item.cantidad, item.precio_unitario || 0]
            );
        }

        // Obtener pedido completo con relaciones
        return await Pedido.obtenerPorId(pedido.id);
    },

    obtenerTodos: async () => {
        const result = await db.query(`
            SELECT p.*, 
                   c.nombre as cliente_nombre, c.email as cliente_email,
                   json_agg(json_build_object(
                       'producto_id', pp.producto_id,
                       'cantidad', pp.cantidad,
                       'precio_unitario', pp.precio_unitario,
                       'producto', json_build_object(
                           'id', prod.id,
                           'nombre', prod.nombre,
                           'precio', prod.precio
                       )
                   )) as items
            FROM pedidos p
            LEFT JOIN clientes c ON p.cliente_id = c.id
            LEFT JOIN pedidos_productos pp ON p.id = pp.pedido_id
            LEFT JOIN productos prod ON pp.producto_id = prod.id
            GROUP BY p.id, c.nombre, c.email
            ORDER BY p.id ASC
        `);
        return result.rows;
    },

    obtenerPorId: async (id) => {
        const result = await db.query(`
            SELECT p.*, 
                   c.nombre as cliente_nombre, c.email as cliente_email,
                   json_agg(json_build_object(
                       'producto_id', pp.producto_id,
                       'cantidad', pp.cantidad,
                       'precio_unitario', pp.precio_unitario,
                       'producto', json_build_object(
                           'id', prod.id,
                           'nombre', prod.nombre,
                           'precio', prod.precio
                       )
                   )) as items
            FROM pedidos p
            LEFT JOIN clientes c ON p.cliente_id = c.id
            LEFT JOIN pedidos_productos pp ON p.id = pp.pedido_id
            LEFT JOIN productos prod ON pp.producto_id = prod.id
            WHERE p.id = $1
            GROUP BY p.id, c.nombre, c.email
        `, [id]);
        return result.rows[0] || null;
    },

    actualizar: async (id, datos) => {
        const { clienteId, total, items } = datos;

        // Actualizar pedido
        await db.query(
            'UPDATE pedidos SET cliente_id = $1, total = $2 WHERE id = $3',
            [clienteId, total, id]
        );

        // Eliminar items antiguos
        await db.query('DELETE FROM pedidos_productos WHERE pedido_id = $1', [id]);

        // Insertar items nuevos
        for (const item of items) {
            await db.query(
                'INSERT INTO pedidos_productos (pedido_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)',
                [id, item.productoId, item.cantidad, item.precio_unitario || 0]
            );
        }

        return await Pedido.obtenerPorId(id);
    },

    eliminar: async (id) => {
        // Los items se eliminan automáticamente por CASCADE
        const result = await db.query('DELETE FROM pedidos WHERE id = $1 RETURNING id', [id]);
        return result.rowCount > 0;
    }
};

module.exports = Pedido;