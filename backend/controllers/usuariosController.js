const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/usuarioModel');

exports.registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        const passwordHash = await bcrypt.hash(password, 12);

        const usuario = await Usuario.crear({ nombre, email, password: passwordHash });

        return res.json({ 
            mensaje: 'Usuario creado correctamente', 
            usuario: { 
                id: usuario.id, 
                _id: usuario.id, 
                nombre: usuario.nombre, 
                email: usuario.email 
            } 
        });
    } catch (error) {
        console.error(error);
        return res.status(400).json({ mensaje: 'hubo un error', error: error.message });
    }
};

exports.autenticarUsuario = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.buscarPorEmail(email);
        const secret = process.env.JWT_SECRET || 'LLAVESECRETA';

        if (!usuario) {
            return res.status(401).json({ mensaje: 'ese usuario no existe' });
        }

        const passwordValido = await bcrypt.compare(password, usuario.password);
        if (!passwordValido) {
            return res.status(401).json({ mensaje: 'Password Incorrecto' });
        }

        const token = jwt.sign({
            email: usuario.email,
            nombre: usuario.nombre,
            id: usuario.id
        }, secret, {
            expiresIn: '1h'
        });

        return res.json({ token });
    } catch (error) {
        console.error(error);
        next(error);
    }
};