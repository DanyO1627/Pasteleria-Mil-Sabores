// ../js/detalle_producto.js

function obtenerProductos() {
  let productos = JSON.parse(localStorage.getItem("productos"));
  if (!productos || productos.length === 0) {
    // fallback: si no hay en localStorage, usar los iniciales
    productos = window.lista_productos || [];
    localStorage.setItem("productos", JSON.stringify(productos));
  }
  return productos;
}

const contenedor = document.getElementById("detalle-container");

function mostrarDetalle() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const productos = obtenerProductos();
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    contenedor.innerHTML = "<p>Producto no encontrado.</p>";
    return;
  }

  const htmlDetalle = `
    <div class="detalle-card" style="text-align: center; padding: 20px;">
      <img src="${producto.imagen}" alt="${producto.nombre}" 
          style="width: 100%; max-width: 400px; border-radius: 12px; margin-bottom: 20px;">
      <h2 style="color: #5a4634; margin-bottom: 15px;">${producto.nombre}</h2>
      <p style="font-size: 18px; color: #9c8575; margin-bottom: 20px;">
        ${producto.descripcion || 'Delicioso producto de nuestra pastelería'}
      </p>
      <p style="font-size: 24px; font-weight: bold; color: #d8a1a7; margin-bottom: 30px;">
        Precio: $${producto.precio}
      </p>
      <button id="btn-agregar" class="btn btn-success"
          style="padding: 12px 30px; font-size: 18px; background: #d8a1a7; border: none; border-radius: 8px;">
          Agregar al carrito
      </button>
    </div>
  `;

  contenedor.innerHTML = htmlDetalle;

  // listener del botón
  const btnAgregar = document.getElementById("btn-agregar");
  if (btnAgregar) {
    btnAgregar.addEventListener("click", () => {
      if (typeof window.agregarAlCarritoId === "function") {
        window.agregarAlCarritoId(producto.id);

        // opcional: redirigir al carrito
        setTimeout(() => {
          window.location.href = "carrito.html";
        }, 1200);
      } else {
        alert("Error: no se pudo agregar al carrito.");
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", mostrarDetalle);