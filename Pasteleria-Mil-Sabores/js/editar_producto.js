document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  // obtener productos desde localStorage o data_productos.js
  let productos = JSON.parse(localStorage.getItem("productos")) || window.lista_productos;
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    alert("Producto no encontrado");
    window.location.href = "inventario.html";
    return;
  }

  // precargar datos en formulario
  document.getElementById("nombre").value = producto.nombre;
  document.getElementById("descripcion").value = producto.descripcion || "";
  document.getElementById("precio").value = producto.precio;
  document.getElementById("imagen").value = producto.imagen;

  // manejar envío del formulario
  document.getElementById("form-editar").addEventListener("submit", (e) => {
    e.preventDefault();

    producto.nombre = document.getElementById("nombre").value;
    producto.descripcion = document.getElementById("descripcion").value;
    producto.precio = Number(document.getElementById("precio").value);
    producto.imagen = document.getElementById("imagen").value;

    // guardar en localStorage
    localStorage.setItem("productos", JSON.stringify(productos));

    alert("✅ Producto actualizado correctamente");
    window.location.href = "inventario.html";
  });
});