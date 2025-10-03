const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const productosRoutes = require('./routes/productos');

app.use('/productos', productosRoutes);

app.get('/ping', (req, res) => {
  res.json({ mensaje: "Funcionando correctamente" });
});
 
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});