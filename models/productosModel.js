
let productos = [
  { id: 1, nombre: "Laptop", precio: 15000, desc: "Laptop Lenovo" },
  { id: 2, nombre: "Mouse", precio: 300, desc: "Mouse gaming Asus" }
];


function obtenerTodos() {
  return productos;
}

function agregar(nombre, precio, desc) {
  const nuevo = {
    id: productos.length + 1,
    nombre,
    precio,
    desc
  };
  productos.push(nuevo);
  return nuevo;
}

module.exports = { obtenerTodos, agregar };

