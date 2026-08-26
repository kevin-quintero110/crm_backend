const Producto = require('../models/productoModel');

const serializeProducto = (producto) => producto ? { ...producto, _id: producto.id } : producto;



exports.nuevoProducto = async (req, res, next) => {
    try {
        const { nombre, precio, imagen } = req.body;

        if (!nombre || !precio) {
            return res.status(400).json({ 
                mensaje: 'Nombre y precio son obligatorios' 
            });
        }

        const producto = await Producto.crear({
            nombre: nombre,
            precio: Number(precio),
            imagen: imagen || null 
        });

        res.json({ 
            mensaje: 'Se agregó un nuevo producto', 
            producto: serializeProducto(producto) 
        });
    } catch (error) {
        console.error('Error al crear producto:', error);
        
        
        if (error.code === '23505') {
            return res.status(400).json({ 
                mensaje: 'Ya existe un producto con ese nombre' 
            });
        }
        
        res.status(400).json({ 
            mensaje: 'Error al crear producto', 
            error: error.message 
        });
        next(error);
    }
};

exports.mostrarProductos = async (req, res, next) => {
    try {
        const productos = await Producto.obtenerTodos();
        res.json(productos.map(serializeProducto));
    } catch (error) {
        console.error('Error al obtener productos:', error);
        res.status(400).json({ 
            mensaje: 'Error al obtener productos', 
            error: error.message 
        });
        next(error);
    }
};

exports.mostrarProducto = async (req, res, next) => {
    try {
        const id = Number(req.params.idProducto);
        
        if (!id || isNaN(id)) {
            return res.status(400).json({ 
                mensaje: 'ID de producto inválido' 
            });
        }

        const producto = await Producto.obtenerPorId(id);

        if (!producto) {
            return res.status(404).json({ 
                mensaje: 'Ese producto no existe' 
            });
        }

        return res.json(serializeProducto(producto));
    } catch (error) {
        console.error('Error al obtener producto:', error);
        res.status(400).json({ 
            mensaje: 'Error al obtener producto', 
            error: error.message 
        });
        next(error);
    }
};

exports.actualizarProducto = async (req, res, next) => {
    try {
        const id = Number(req.params.idProducto);
        const { nombre, precio, imagen } = req.body;

        
        if (!id || isNaN(id)) {
            return res.status(400).json({ 
                mensaje: 'ID de producto inválido' 
            });
        }

        
        const productoAnterior = await Producto.obtenerPorId(id);

        if (!productoAnterior) {
            return res.status(404).json({ 
                mensaje: 'Producto no encontrado' 
            });
        }

        
        const producto = await Producto.actualizar(id, {
            nombre: nombre || productoAnterior.nombre,
            precio: precio !== undefined ? Number(precio) : productoAnterior.precio,
            imagen: imagen || productoAnterior.imagen 
        });

        res.json(serializeProducto(producto));
    } catch (error) {
        console.error('Error al actualizar producto:', error);
        
        if (error.code === '23505') {
            return res.status(400).json({ 
                mensaje: 'Ya existe un producto con ese nombre' 
            });
        }
        
        res.status(400).json({ 
            mensaje: 'Error al actualizar producto', 
            error: error.message 
        });
        next(error);
    }
};

exports.eliminarProducto = async (req, res, next) => {
    try {
        const id = Number(req.params.idProducto);

        if (!id || isNaN(id)) {
            return res.status(400).json({ 
                mensaje: 'ID de producto inválido' 
            });
        }

        const eliminado = await Producto.eliminar(id);

        if (!eliminado) {
            return res.status(404).json({ 
                mensaje: 'Producto no encontrado' 
            });
        }

        res.json({ 
            mensaje: 'El Producto se ha eliminado' 
        });
    } catch (error) {
        console.error('Error al eliminar producto:', error);
        res.status(400).json({ 
            mensaje: 'Error al eliminar producto', 
            error: error.message 
        });
        next(error);
    }
};

exports.buscarProducto = async (req, res, next) => {
    try {
        const { query } = req.params;

        if (!query || query.trim() === '') {
            return res.status(400).json({ 
                mensaje: 'Debes ingresar un término de búsqueda' 
            });
        }

        const productos = await Producto.buscar(query);
        res.json(productos.map(serializeProducto));
    } catch (error) {
        console.error('Error al buscar productos:', error);
        res.status(400).json({ 
            mensaje: 'Error al buscar productos', 
            error: error.message 
        });
        next(error);
    }
};