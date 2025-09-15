// Usuarios 30 creados aleatoriamente
// Precios de nuestros pasteles
const precios = [12000, 15000, 18000, 20000, 25000];
const USERS = Array.from({ length: 30 }).map((_, i) => {
  const estados = ["Activo", "Pendiente", "Suspendido"];
  const nombres = ["Daniela", "Constanza", "Evelin", "Goliat", "Steven", "Ana", "Felipe", "Juan", "Pedro", "Ariel"];
  const apellidos = ["Olivero", "Pino", "Calderon", "Espinoza", "Leiva", "Vega", "Toro", "Cáceres", "Martinez", "Rodriguez"];
  const nombre = `${nombres[i % nombres.length]} ${apellidos[(i * 3) % apellidos.length]}`;
  
  // Fecha
  return {
    fecha: new Date(2025, (i % 12), (i % 28) + 1).toISOString().slice(0, 10),
    id: "USR" + String(1000 + i),
    nombre,
    // Email basado en el nombre
    email: nombre.toLowerCase().replaceAll(" ", ".") + "@mail.com",
    estado: estados[i % estados.length],
    // Monto aleatorio 
    monto: precios[i % precios.length] // Se repite según el índice
  };
});

// Cargar usuarios guardados manualmente en localStorage
const usuariosExtra = JSON.parse(localStorage.getItem("usuariosExtra") || "[]");

// Unir los usuarios iniciales con los nuevos
USERS.push(...usuariosExtra);

// Aplicar ediciones guardadas en localStorage
try {
  const editsRaw = localStorage.getItem("usuariosEditados");
  if (editsRaw) {
    const edits = JSON.parse(editsRaw);
    if (edits && typeof edits === 'object') {
      // Reemplazar cada usuario por su versión editada si existe
      for (let i = 0; i < USERS.length; i++) {
        const u = USERS[i];
        if (u && edits[String(u.id)]) {
          USERS[i] = { ...u, ...edits[String(u.id)] };
        }
      }
    }
  }
} catch (e) {
  console.warn("No se pudieron aplicar ediciones desde localStorage:", e);
}

// Opcional: también guardar USERS actualizada en localStorage para consistencia
try {
  localStorage.setItem("USERS", JSON.stringify(USERS));
} catch(e) { 
  console.warn("No se pudo guardar en localStorage:", e);
}

// --- Estado global de la vista -----------------------------------------------
// Configuración de página, ordenamiento y filtros activos.
const state = {
  rowsPerPage: 15,   // Cuántas filas mostrar por página
  page: 1,           // Página actual (1-indexed)
  sortKey: "fecha",  // Columna por la que se ordena
  sortDir: "desc",   // Dirección de orden: 'asc' | 'desc'
  filtroEstado: "",  // Filtro por estado (string vacío = todos)
  query: ""          // Búsqueda de texto libre
};

// Elementos del DOM
const $tbody = document.querySelector("#usersTable tbody");
const $paginacion = document.getElementById("paginacion");
const $rows = document.getElementById("rowsSelect");
const $estado = document.getElementById("estadoSelect");
const $search = document.getElementById("searchInput");
const $thead = document.querySelectorAll("#usersTable thead th");

// Formatear dinero
const formatMoney = (valor) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(valor);

// Función de comparación para ordenamiento
const cmp = (a, b, dir) => (dir === "asc" ? (a > b ? 1 : a < b ? -1 : 0) : (a < b ? 1 : a > b ? -1 : 0));

// Obtener datos filtrados y ordenados
function getFiltered() {
  return USERS.filter(u => {
    // Pasa filtro por estado si hay uno seleccionado
    const matchEstado = !state.filtroEstado || u.estado === state.filtroEstado;
    // Búsqueda de texto (nombre, email o id)
    const q = state.query.trim().toLowerCase();
    const matchQ = !q || [u.nombre, u.email, u.id].some(f => f && f.toLowerCase().includes(q));
    return matchEstado && matchQ;
    // Ordenamiento por la clave y dirección elegidas
  }).sort((a, b) => cmp(a[state.sortKey], b[state.sortKey], state.sortDir));
}

// Renderizar tabla 
function renderTable() {
  const data = getFiltered();
  const start = (state.page - 1) * state.rowsPerPage;
  const slice = data.slice(start, start + state.rowsPerPage);

  $tbody.innerHTML = slice.map(u => `
    <tr>
      <td>${u.fecha}</td>
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.email}</td>
      <td><span class="badge ${u.estado.toLowerCase()}">${u.estado}</span></td>
      <td class="text-right">${formatMoney(u.monto)}</td>
      <td>
        <button class="btn btn-sm btn-primary editar" data-id="${u.id}">Editar</button>
      </td>
    </tr>
  `).join("");

  renderPagination(data.length);
}

// Renderizar paginación
function renderPagination(total) {
  const pages = Math.max(1, Math.ceil(total / state.rowsPerPage));
  state.page = Math.min(state.page, pages); // Si la página quedó fuera de rango por un filtro, se corrige
  
  // Botones numéricos, anterior de la página
  let html = `<button ${state.page === 1 ? "disabled" : ""} data-nav="prev">«</button>`;
  for (let p = 1; p <= pages; p++) {
    html += `<button class="${p === state.page ? "active" : ""}" data-page="${p}">${p}</button>`;
  }
  // Botón "Siguiente"
  html += `<button ${state.page === pages ? "disabled" : ""} data-nav="next">»</button>`;

  $paginacion.innerHTML = html;
  
  // Click en número de página
  $paginacion.querySelectorAll("[data-page]").forEach(btn => {
    btn.addEventListener("click", e => {
      state.page = Number(e.currentTarget.dataset.page);
      renderTable();
    });
  });
  
  // Click en anterior/siguiente
  $paginacion.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", e => {
      if (e.currentTarget.dataset.nav === "prev" && state.page > 1) state.page--;
      if (e.currentTarget.dataset.nav === "next") state.page++;
      renderTable();
    });
  });
}

// Event listeners
if ($rows) {
  $rows.addEventListener("change", e => { 
    state.rowsPerPage = Number(e.target.value); 
    state.page = 1; 
    renderTable(); 
  });
}

if ($estado) {
  $estado.addEventListener("change", e => { 
    state.filtroEstado = e.target.value; 
    state.page = 1; 
    renderTable(); 
  });
}

if ($search) {
  $search.addEventListener("input", e => { 
    state.query = e.target.value; 
    state.page = 1; 
    renderTable(); 
  });
}

// Hacer las columnas ordenables
$thead.forEach(th => {
  th.style.cursor = "pointer";
  th.addEventListener("click", () => {
    const key = th.dataset.key;
    if (!key) return;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else { 
      state.sortKey = key; 
      state.sortDir = "asc"; 
    }
    renderTable();
  });
});

// Renderizar tabla inicial
renderTable();

// Event listener para el botón de editar (usando event delegation)
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("editar")) {
    e.preventDefault(); // Prevenir comportamiento por defecto
    const id = e.target.dataset.id;
    console.log("Editando usuario con ID:", id); // Para debug
    if (id) {
      window.location.href = `editar_usuario.html?id=${id}`;
    } else {
      console.error("No se encontró el ID del usuario");
    }
  }
});

// Función para refrescar la tabla (útil después de editar)
window.refreshTable = function() {
  // Recargar datos desde localStorage
  try {
    const editsRaw = localStorage.getItem("usuariosEditados");
    if (editsRaw) {
      const edits = JSON.parse(editsRaw);
      if (edits && typeof edits === 'object') {
        for (let i = 0; i < USERS.length; i++) {
          const u = USERS[i];
          if (u && edits[String(u.id)]) {
            USERS[i] = { ...u, ...edits[String(u.id)] };
          }
        }
      }
    }
  } catch (e) {
    console.warn("Error al recargar ediciones:", e);
  }
  
  renderTable();
};

// Debug: mostrar en consola cuando se carga el script
console.log("usuario_admin.js cargado correctamente");
console.log("Usuarios cargados:", USERS.length);