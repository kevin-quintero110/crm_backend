const Cliente = require('../models/clienteModel');

const serializeCliente = (cliente) => cliente ? { ...cliente, _id: cliente.id } : cliente;

exports.nuevoCliente = async (req, res, next) => {
    try {
        const { nombre, email, telefono, empresa } = req.body;
        
        // Verificar si el email ya existe
        const existente = await Cliente.obtenerPorEmail ? 
            await Cliente.obtenerPorEmail(email) : null;
        
        if (existente) {
            return res.status(400).json({ mensaje: 'Ya existe un cliente con ese email' });
        }

        const cliente = await Cliente.crear({ nombre, email, telefono, empresa });

        res.json({ mensaje: 'Se agregó un nuevo cliente', cliente: serializeCliente(cliente) });
    } catch (error) {
        console.error(error);
        res.status(400).json({ mensaje: 'Error al crear cliente', error: error.message });
        next(error);
    }
};

exports.mostrarClientes = async (req, res, next) => {
    try {
        const clientes = await Cliente.obtenerTodos();
        res.json(clientes.map(serializeCliente));
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.mostrarCliente = async (req, res, next) => {
    try {
        const cliente = await Cliente.obtenerPorId(Number(req.params.idCliente));

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Ese cliente no existe' });
        }

        return res.json(serializeCliente(cliente));
    } catch (error) {
        console.error(error);
        next(error);
    }
};

exports.actualizarCliente = async (req, res, next) => {
    try {
        const id = Number(req.params.idCliente);
        const { nombre, email, telefono, empresa } = req.body;

        const clienteActualizado = await Cliente.actualizar(id, { nombre, email, telefono, empresa });

        if (!clienteActualizado) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }

        res.json(serializeCliente(clienteActualizado));
    } catch (error) {
        console.error(error);
        res.status(400).json({ mensaje: 'Error al actualizar cliente', error: error.message });
        next(error);
    }
};

exports.eliminarCliente = async (req, res, next) => {
    try {
        const id = Number(req.params.idCliente);
        const eliminado = await Cliente.eliminar(id);

        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' });
        }

        res.json({ mensaje: 'El cliente se ha eliminado' });
    } catch (error) {
        console.error(error);
        res.status(400).json({ mensaje: 'Error al eliminar cliente', error: error.message });
        next(error);
    }
};