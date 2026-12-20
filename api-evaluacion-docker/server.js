const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;
const ENTORNO = process.env.ENTORNO || 'desarrollo';

app.get('/', (req, res) => {
    res.json({
        nombre: 'Inventario Express',
        descripcion: 'API de evaluación Docker',
        entorno: ENTORNO
    });
});

app.get('/estado', (req, res) => {
    res.json({
        activo: true,
        servicio: 'inventario'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
    console.log(`Entorno activo: ${ENTORNO}`);
});
