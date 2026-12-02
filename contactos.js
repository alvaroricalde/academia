
const express = require('express');
const mysql = require('mysql2');

const router = express.Router();

let conexion = mysql.createConnection({
    host: process.env.MYSQLHOST || "127.0.0.1",
    port: process.env.MYSQLPORT || 3306,
    database: process.env.MYSQLDATABASE || "academia",
    user: process.env.MYSQLUSER || "root",
    password: process.env.MYSQLPASSWORD || ""
});

conexion.connect(function(error) {
    if (error) {
        console.log("Error de conexión:", error.message);
    } else {
        console.log("¡Conexión a MySQL exitosa!");
    }
});

router.post('/validar', function(req, res) {

    const datos = req.body;

    let nombres = datos.nombres;
    let direction = datos.direction;
    let correo = datos.correo;
    let comentarios = datos.comentarios;

    let registrar = "INSERT INTO datos (nombres, direction, correo, comentarios) VALUES (?, ?, ?, ?)";

    conexion.query(registrar, [nombres, direction, correo, comentarios], function(error) {

        if (error) {
            console.log(error);
            return res.status(500).send("Error al registrar los datos");
        }

        res.send(`
            <script>
                alert("Datos enviados correctamente");
                window.location.href="/contactos.html";
            </script>
        `);

    });

});

module.exports = router;
