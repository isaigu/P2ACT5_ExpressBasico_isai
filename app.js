// ============================================
//  P2ACT5_ExpressBasico_Isai
//  Servidor Express que sirve un tutorial de Git
// ============================================

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para servir archivos estáticos (css, imágenes, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Configuración del motor de vistas (usamos HTML plano con sendFile)
const viewsDir = path.join(__dirname, 'views');

// ---------- Rutas ----------

// Página principal: portada del tutorial
app.get('/', (req, res) => {
  res.sendFile(path.join(viewsDir, 'index.html'));
});

// Sección: Instalación de Git
app.get('/instalacion', (req, res) => {
  res.sendFile(path.join(viewsDir, 'instalacion.html'));
});

// Sección: Estados de Git
app.get('/estados', (req, res) => {
  res.sendFile(path.join(viewsDir, 'estados.html'));
});

// Sección: Uso básico de Git
app.get('/uso', (req, res) => {
  res.sendFile(path.join(viewsDir, 'uso.html'));
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).send('<h1>404 - Página no encontrada</h1><a href="/">Volver al inicio</a>');
});

// ---------- Arranque del servidor ----------
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
