
const express = require('express');
const app = express();

const contactos = require('./contactos');
const login = require('./login');

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(express.static(__dirname));

// Rutas de contactos y login
app.use(contactos);
app.use(login);

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});
