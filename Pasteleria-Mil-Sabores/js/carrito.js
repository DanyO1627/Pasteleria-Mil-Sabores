/* ../js/carrito.js - pega todo este archivo reemplazando el anterior */
/* Manejo robusto del carrito: normaliza datos antiguos (ids), guarda cantidad, muestra, actualiza contador. */

(function(){
  // lee raw desde localStorage
  function obtenerCarritoRaw(){
    try { return JSON.parse(localStorage.getItem('carrito')) || []; }
    catch(e){ return []; }
  }

  // guarda carrito (array de objetos {id,nombre,precio,imagen,cantidad})
  function guardarCarrito(carrito){
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  // Normaliza una entrada cruda (puede ser número, objeto incompleto, objeto completo)
  // Para normalizar se usa window.lista_productos si existe.
  function normalizarCarritoRaw(raw){
    const lista = window.lista_productos || [];
    const out = [];

    raw.forEach(it => {
      if (typeof it === 'number') {
        const p = lista.find(x => x.id === it);
        if (p) out.push({...p, cantidad: 1});
        else out.push({id: it, nombre: 'Producto desconocido', precio: 0, imagen: '', cantidad: 1});
        return;
      }

      if (!it || typeof it !== 'object') return;

      // si viene un objeto con solo id o sin nombre/precio -> intentar completar desde lista
      if (it.id && (!it.nombre || it.precio === undefined)) {
        const p = lista.find(x => x.id === it.id);
        if (p) out.push({...p, cantidad: it.cantidad || 1});
        else out.push({...it, cantidad: it.cantidad || 1});
        return;
      }

      // si ya viene con nombre/precio -> usarlo y asegurar cantidad
      out.push({
        id: it.id ?? null,
        nombre: it.nombre ?? 'Producto desconocido',
        precio: Number(it.precio) || 0,
        imagen: it.imagen || '',
        cantidad: it.cantidad || 1
      });
    });

    return out;
  }

  // actualiza el badge del header
  function actualizarContadorCarrito(){
    const raw = obtenerCarritoRaw();
    const norm = normalizarCarritoRaw(raw);
    const total = norm.reduce((s,i)=> s + (i.cantidad||0), 0);
    const contador = document.getElementById('cart-count') || document.getElementById('contador-carrito') || document.querySelector('.badge-cart');
    if (contador) contador.textContent = total;
  }

  // función pública para agregar por id (usada en productos.html)
  function agregarAlCarritoId(idProducto){
    const lista = window.lista_productos || [];
    const producto = lista.find(p => p.id === idProducto);
    if (!producto) {
      console.warn('agregarAlCarritoId: producto no encontrado para id', idProducto);
      return;
    }

    // normalizar y trabajar con carrito normalizado
    let carrito = normalizarCarritoRaw(obtenerCarritoRaw());
    const item = carrito.find(it => it.id === idProducto);
    if (item) item.cantidad = (item.cantidad || 1) + 1;
    else carrito.push({...producto, cantidad: 1});

    guardarCarrito(carrito);
    actualizarContadorCarrito();
    // intenta no usar alert en producción, pero te lo dejo por feedback inmediato
    alert(`${producto.nombre} agregado al carrito`);
  }

  // funciones para la página carrito.html
  function mostrarCarrito(){
    const raw = obtenerCarritoRaw();
    const carrito = normalizarCarritoRaw(raw);
    // guardo normalizado para limpiar datos viejos
    guardarCarrito(carrito);

    const cartList = document.getElementById('cart-list');
    const totalPriceEl = document.getElementById('total-price');

    if (!cartList) return; // si no estamos en la página carrito, no hacer nada

    cartList.innerHTML = '';

    if (carrito.length === 0){
      cartList.innerHTML = '<p class="cart-empty">El carrito está vacío.</p>';
      if (totalPriceEl) totalPriceEl.textContent = '$0';
      return;
    }

    let total = 0;

    carrito.forEach(item => {
      const nombre = item.nombre || 'Producto desconocido';
      const precio = Number(item.precio) || 0;
      const cantidad = item.cantidad || 1;

      const div = document.createElement('div');
      div.className = 'cart-item';

      // estructura: imagen + nombre --- subtotal + controles
      div.innerHTML = `
        <div style="display:flex; gap:12px; align-items:center;">
          ${ item.imagen ? `<img src="${item.imagen}" alt="${nombre}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;">` : '' }
          <div>
            <strong>${nombre}</strong><br>
            <small>$${precio} c/u</small>
          </div>
        </div>

        <div style="text-align:right;">
          <div style="font-weight:600;">$${precio * cantidad}</div>
          <div style="margin-top:8px; display:flex; gap:6px; align-items:center; justify-content:flex-end;">
            <button class="btn-small" data-action="menos" data-id="${item.id}">−</button>
            <span>${cantidad}</span>
            <button class="btn-small" data-action="mas" data-id="${item.id}">+</button>
            <button class="btn-small remove" data-id="${item.id}" style="margin-left:8px">Eliminar</button>
          </div>
        </div>
      `;
      cartList.appendChild(div);
      total += precio * cantidad;
    });

    if (totalPriceEl) totalPriceEl.textContent = `$${total}`;

    // añadir listeners
    cartList.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        if (btn.classList.contains('remove')) {
          quitarProducto(id);
        } else if (btn.dataset.action === 'mas') {
          cambiarCantidad(id, +1);
        } else if (btn.dataset.action === 'menos') {
          cambiarCantidad(id, -1);
        }
      });
    });
  }

  function cambiarCantidad(id, delta){
    let carrito = normalizarCarritoRaw(obtenerCarritoRaw());
    const item = carrito.find(i => i.id === id);
    if (!item) return;
    item.cantidad = Math.max(0, (item.cantidad || 1) + delta);
    carrito = carrito.filter(i => i.cantidad > 0);
    guardarCarrito(carrito);
    actualizarContadorCarrito();
    mostrarCarrito();
  }

  function quitarProducto(id){
    let carrito = normalizarCarritoRaw(obtenerCarritoRaw());
    carrito = carrito.filter(i => i.id !== id);
    guardarCarrito(carrito);
    actualizarContadorCarrito();
    mostrarCarrito();
  }

  function vaciarCarrito(){
    guardarCarrito([]);
    actualizarContadorCarrito();
    mostrarCarrito();
  }

  // checkout seguro (solo si existe el botón)
  function setupCheckout(){
    const btn = document.getElementById('checkout-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const carrito = normalizarCarritoRaw(obtenerCarritoRaw());
      if (carrito.length === 0){
        alert('Tu carrito está vacío.');
        return;
      }
      const total = carrito.reduce((s,i)=> s + (Number(i.precio)||0) * (i.cantidad||1), 0);
      alert(`Gracias por tu compra. Total: $${total}`);
      vaciarCarrito();
    });
  }

  // Hacer públicas las funciones que otras páginas (productos) llamarán
  window.agregarAlCarritoId = agregarAlCarritoId;
  window.vaciarCarrito = vaciarCarrito;

  // init al cargar
  document.addEventListener('DOMContentLoaded', () => {
    actualizarContadorCarrito();
    mostrarCarrito();
    setupCheckout();
  });

})();