// Importación de las dependencias
const express = require('express');
const path = require('path');
const app = express();
const routes = require('./routes');  // Se importan las rutas que ya creaste

// Configuración para aceptar JSON y datos de formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Definir los archivos estáticos (CSS, JS, imágenes, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Usar las rutas del backend (como las rutas de pizzas e ingredientes)
app.use(routes);

// Rutas para servir las vistas (HTML) directamente
app.get('/views/:page', (req, res) => {
    const page = req.params.page;  // Nombre de la vista
    res.sendFile(path.join(__dirname, 'views', page));  // Se sirve la vista correspondiente
});

// Iniciar el servidor en el puerto 3000
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
