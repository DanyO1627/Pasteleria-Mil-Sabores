document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-editar");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // 1. Cargar lista desde localStorage o lista base
    let productos = JSON.parse(localStorage.getItem("productos")) || window.lista_productos || [];

    // 2. Crear nuevo producto
    const nuevoProducto = {
      id: productos.length ? productos[productos.length - 1].id + 1 : 1,
      nombre: document.getElementById("nombre").value.trim(),
      descripcion: document.getElementById("descripcion").value.trim(),
      precio: parseFloat(document.getElementById("precio").value),
      imagen: document.getElementById("imagen").value.trim() || "../img/default.jpg"
    };

    // 3. Agregar a la lista
    productos.push(nuevoProducto);

    // 4. Guardar en localStorage
    localStorage.setItem("productos", JSON.stringify(productos));

    // 5. Redirigir al inventario
    window.location.href = "inventario.html";
  });
});
