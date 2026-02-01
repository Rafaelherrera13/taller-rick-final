const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Importar rutas
const rickRoutes = require('./src/routes/rickRoutes');

// Middleware para entender JSON
app.use(express.json());

// Usar las rutas
app.use('/api/rick', rickRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});