const express = require('express');
const router = express.Router();

// ✅ CORREGIDO: Todas las importaciones con nombres consistentes
const clienteController = require('../controllers/clienteController'); // El archivo se llama clienteController
const productosController = require('../controllers/productosController');
const pedidosController = require('../controllers/pedidosController');
const usuariosController = require('../controllers/usuariosController');
const auth = require('../middleware/auth');

module.exports = function() {

    router.get('/', (req, res) => {
        res.json({ mensaje: 'API CRM funcionando' })
    });

    // ====================
    // RUTAS DE CLIENTES
    // ====================
    router.post('/clientes', auth, clienteController.nuevoCliente);
    router.get('/clientes', auth, clienteController.mostrarClientes);
    router.get('/clientes/:idCliente', auth, clienteController.mostrarCliente);
    router.put('/clientes/:idCliente', auth, clienteController.actualizarCliente);
    router.delete('/clientes/:idCliente', auth, clienteController.eliminarCliente);

    // ====================
    // RUTAS DE PRODUCTOS
    // ====================
    router.post('/productos', auth, productosController.nuevoProducto);
    router.get('/productos', auth, productosController.mostrarProductos); 
    router.get('/productos/:idProducto', auth, productosController.mostrarProducto);
    router.put('/productos/:idProducto', auth, productosController.actualizarProducto);
    router.delete('/productos/:idProducto', auth, productosController.eliminarProducto);
    router.post('/productos/busqueda/:query', auth, productosController.buscarProducto);

    // ====================
    // RUTAS DE PEDIDOS
    // ====================
    router.post('/pedidos/nuevo/:idUsuario', auth, pedidosController.nuevoPedido);
    router.get('/pedidos', auth, pedidosController.mostrarPedidos);
    router.get('/pedidos/:idPedido', auth, pedidosController.mostrarPedido);
    router.put('/pedidos/:idPedido', auth, pedidosController.actualizarPedido);
    router.delete('/pedidos/:idPedido', auth, pedidosController.eliminarPedido);
    router.patch('/pedidos/:idPedido/notificar', auth, pedidosController.marcarNotificado);

    // ====================
    // RUTAS DE USUARIOS
    // ====================
    router.post('/crear-cuenta', usuariosController.registrarUsuario);
    router.post('/iniciar-sesion', usuariosController.autenticarUsuario);

    return router;
};