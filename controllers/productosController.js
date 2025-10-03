const productosModel = require('../models/productosModel');

exports.obtenerProductos = (req, res) => {
  res.json(productosModel.obtenerTodos());
};

exports.agregarProducto = (req, res) => {
  const { nombre, precio, desc } = req.body;
  if (!nombre || !precio || !desc) {
    return res.status(400).json({ error: "Faltan datos: nombre o precio" });
  }
  const nuevoProducto = productosModel.agregar(nombre, precio, desc);
  res.status(201).json(nuevoProducto);
};
