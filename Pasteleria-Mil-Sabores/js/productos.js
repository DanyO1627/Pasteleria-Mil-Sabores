function obtenerProductos() {
  // Si existen en localStorage, usar esos
  let productos = JSON.parse(localStorage.getItem("productos"));
  if (!productos || productos.length === 0) {
    // Si no, usar los del archivo data_productos.js
    productos = window.lista_productos || [];
    localStorage.setItem("productos", JSON.stringify(productos));
  }
  return productos;
}

// Se obtiene el contenedor donde van las tarjetas
const contenedor = document.getElementById("productos-container");

// 🖼️ Función que dibuja los productos en pantalla
function mostrarListaProductos(lista) {
  contenedor.innerHTML = "";

  lista.forEach(producto => {
    const columna = document.createElement("div");
    columna.className = "card-producto";

    columna.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div class="info">
        <h3>${producto.nombre}</h3>
        <p class="precio">$${producto.precio}</p>
        <div class="acciones">
          <button type="button" class="btn btn-primary ver-detalle">Ver detalle</button>
          <button class="btn btn-success agregar">Agregar</button>
        </div>
      </div>
    `;

    columna.querySelector('.ver-detalle').addEventListener('click', () => {
      verDetalle(producto.id);
    });

    columna.querySelector('.agregar').addEventListener('click', () => {
      window.agregarAlCarritoId(producto.id);
    });

    contenedor.appendChild(columna);
  });
}

// 🔄 Cargar todos los productos
function cargarProductos() {
  const lista = obtenerProductos();
  mostrarListaProductos(lista);
  actualizarCantidadCarrito();
}

// 🛒 Actualizar la cantidad del carrito
function actualizarCantidadCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const totalItems = carrito.reduce((t, item) => t + (item.cantidad || 1), 0);
  document.getElementById("cart-count").textContent = totalItems;
}

// 🔍 Filtro buscador
function aplicarFiltro() {
  const texto = document.getElementById("search-input").value.trim().toLowerCase();
  const productos = obtenerProductos();

  if (texto === "") {
    mostrarListaProductos(productos);
    return;
  }

  let filtrados = [];
  if (/^\d+$/.test(texto)) {
    const idBusca = parseInt(texto, 10);
    filtrados = productos.filter(p => p.id === idBusca);
  } else {
    filtrados = productos.filter(p => p.nombre.toLowerCase().includes(texto));
  }

  mostrarListaProductos(filtrados);
}

function verDetalle(id) {
  window.location.href = `detalle_producto.html?id=${id}`;
}

// 📌 Inicialización
document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();

  document.getElementById("search-input").addEventListener("input", aplicarFiltro);
  document.getElementById("clear-search").addEventListener("click", () => {
    document.getElementById("search-input").value = "";
    aplicarFiltro();
  });
});