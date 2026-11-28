
const express = require('express');
const mysql = require('mysql2');

const router = express.Router();

// Conexión a MySQL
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

// Validar inicio de sesión
router.post('/login', function(req, res) {

    const usuario = req.body.usuario;
    const password = req.body.password;

    let consultar = "SELECT * FROM academia WHERE usuario = ? AND password = ?";

    conexion.query(consultar, [usuario, password], function(error, resultados) {

        if (error) {
            console.log(error);
            return res.status(500).send("Error al consultar la base de datos");
        }

        if (resultados.length == 1) {
            res.redirect('/pagina.html');
        } else {
            res.send(`
                <script>
                    alert("Usuario incorrecto");
                    window.location.href="/login.html";
                </script>
            `);
        }

    });

});

module.exports = router;
