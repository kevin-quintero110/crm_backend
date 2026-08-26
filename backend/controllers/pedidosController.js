const db = require('../config/db'); 
const Pedido = require('../models/pedidoModel');
const serializePedido = (pedido) => pedido ? { ...pedido, _id: pedido.id } : pedido;

exports.nuevoPedido = async (req, res, next) => {
    try {
        const clienteId = Number(req.body.clienteId ?? req.params.idUsuario);
        const pedidoItems = Array.isArray(req.body.pedido) ? req.body.pedido : [];

        // Calcular total si no viene
        let total = Number(req.body.total) || 0;
        if (!req.body.total) {
            // Si no viene total, calcularlo
            for (const item of pedidoItems) {
                const result = await db.query('SELECT precio FROM productos WHERE id = $1', [item.productoId]);
                if (result.rows[0]) {
                    total += item.cantidad * result.rows[0].precio;
                }
            }
        }

        const pedido = await Pedido.crear({
            clienteId,
            total,
            items: pedidoItems.map(item => ({
                productoId: Number(item.productoId || item.producto),
                cantidad: Number(item.cantidad) || 1,
                precio_unitario: Number(item.precio_unitario) || 0
            }))
        });

        res.json({ mensaje: 'Se agregó un nuevo pedido', pedido: serializePedido(pedido) });
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.mostrarPedidos = async (req, res, next) => {
    try {
        const pedidos = await Pedido.obtenerTodos();
        res.json(pedidos.map(serializePedido));
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.mostrarPedido = async (req, res, next) => {
    try {
        const pedido = await Pedido.obtenerPorId(Number(req.params.idPedido));

        if (!pedido) {
            return res.status(404).json({ mensaje: 'Ese pedido no existe' });
        }

        return res.json(serializePedido(pedido));
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.actualizarPedido = async (req, res, next) => {
    try {
        const pedidoId = Number(req.params.idPedido);
        const items = Array.isArray(req.body.pedido) ? req.body.pedido : [];

        // Verificar si existe
        const existe = await Pedido.obtenerPorId(pedidoId);
        if (!existe) {
            return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        }

        const pedido = await Pedido.actualizar(pedidoId, {
            clienteId: req.body.clienteId ? Number(req.body.clienteId) : existe.cliente_id,
            total: req.body.total !== undefined ? Number(req.body.total) : existe.total,
            items: items.map(item => ({
                productoId: Number(item.productoId || item.producto),
                cantidad: Number(item.cantidad) || 1,
                precio_unitario: Number(item.precio_unitario) || 0
            }))
        });

        res.json(serializePedido(pedido));
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.eliminarPedido = async (req, res, next) => {
    try {
        const id = Number(req.params.idPedido);
        const eliminado = await Pedido.eliminar(id);

        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        }

        res.json({ mensaje: 'Se ha eliminado el pedido' });
    } catch (error) {
        console.error(error);
        next(error);
    }
};
exports.marcarNotificado = async (req, res, next) => {
    try {
        const id = Number(req.params.idPedido);
        const result = await db.query(
            'UPDATE pedidos SET notificado = true WHERE id = $1 RETURNING *',
            [id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ mensaje: 'Pedido no encontrado' });
        }
        
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        next(error);
    }
};