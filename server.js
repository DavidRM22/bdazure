const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { sql, connectDB } = require('./db');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

connectDB();

// 🔹 REGISTRAR PRODUCTO
app.post('/productos', async (req, res) => {
    const { nombre, descripcion, precio, stock } = req.body;

    try {
        await sql.query`
            INSERT INTO productos (nombre, descripcion, precio, stock)
            VALUES (${nombre}, ${descripcion}, ${precio}, ${stock})
        `;

        res.json({ mensaje: 'Producto registrado' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

// 🔹 OBTENER PRODUCTOS
app.get('/productos', async (req, res) => {
    try {
        const result = await sql.query`SELECT * FROM productos`;
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error');
    }
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Servidor público corriendo');
});