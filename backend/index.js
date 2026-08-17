const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// RUTAS - Asegúrate que sea así
app.use('/', require('./routes')());

// Ruta raíz para pruebas
app.get('/', (req, res) => {
    res.json({ mensaje: 'API CRM funcionando' });
});

// Iniciar servidor - OBLIGATORIO para Render
app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Backend corriendo en puerto ${port}`);
});