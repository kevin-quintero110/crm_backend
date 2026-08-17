const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config({
    path: path.resolve(__dirname, '.env')
});

const routes = require('./routes');

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Carpeta pública para uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// CORS - PERMITIR TODOS EN PRODUCCIÓN
const corsOptions = {
    origin: process.env.FRONTEND_URL || '*',
    credentials: true
};
app.use(cors(corsOptions));

// Rutas
app.use('/', routes());

// PUERTO
const port = process.env.PORT || 5000;

// Iniciar servidor
app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Backend corriendo en puerto ${port}`);
});

// Exportar para pruebas
module.exports = app;