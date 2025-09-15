document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("lista-inventario");

  // Cargar productos desde localStorage o lista original
  let productos = JSON.parse(localStorage.getItem("productos")) || window.lista_productos;

  contenedor.innerHTML = ""; // limpiar

  productos.forEach(p => {
    const div = document.createElement("div");
    div.className = "col-md-6 col-lg-4"; // grid bootstrap

    div.innerHTML = `
      <div class="inventario-card">
        <img src="${p.imagen}" alt="${p.nombre}">
        <div class="ms-3">
          <h5>${p.nombre}</h5>
          <p class="mb-1">$${p.precio}</p>
          <a href="editar_producto.html?id=${p.id}" class="btn btn-primary btn-sm">Editar</a>
        </div>
      </div>
    `;

    contenedor.appendChild(div);
  });
});