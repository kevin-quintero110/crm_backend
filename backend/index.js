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

// RUTAS - Aquí está el problema
app.use('/', require('./routes')());  // <-- Debe tener los paréntesis

// Iniciar servidor
app.listen(port, () => {
    console.log(`🚀 Backend corriendo en http://localhost:${port}`);
});