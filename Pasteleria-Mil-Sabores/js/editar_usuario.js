function validarFormulario() {
  let errores = [];
  
  // Obtener todas las variables correctamente
  let nombre = document.getElementById("nombre").value.trim(); 
  let email = document.getElementById("email").value.trim();
  let telefono = document.getElementById("telefono").value.trim();
  let region = document.getElementById("region").value;
  let comuna = document.getElementById("comuna").value;
  let clave1 = document.getElementById("clave1").value;
  let clave2 = document.getElementById("clave2").value;

  // Validaciones mejoradas
  if (nombre === "") {
    errores.push("El nombre no puede estar vacío.");
  }

  // Validación de email más robusta
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errores.push("El correo electrónico no es válido.");
  }

  // Validar teléfono (opcional pero si se ingresa debe ser válido)
  if (telefono && !/^\+?[\d\s-()]{8,15}$/.test(telefono)) {
    errores.push("El teléfono no tiene un formato válido.");
  }

  // Validar contraseña solo si se ingresó
  if (clave1 && clave1.length < 6) {
    errores.push("La contraseña debe tener al menos 6 caracteres.");
  }

  // Confirmar contraseña solo si se ingresaron ambas
  if (clave1 || clave2) {
    if (clave1 !== clave2) {
      errores.push("Las contraseñas no coinciden.");
    }
  }

  // Mostrar mensajes
  let mensajesDiv = document.getElementById("mensajes");
  mensajesDiv.innerHTML = "";

  if (errores.length > 0) {
    mensajesDiv.innerHTML = `<div class="alert alert-danger"><ul><li>${errores.join("</li><li>")}</li></ul></div>`;
    return false; // No continuar si hay errores
  }

  // --- Actualizar usuario usando el mismo sistema que usuario_admin.js ---
  try {
    // Cargar ediciones existentes
    const editsRaw = localStorage.getItem("usuariosEditados") || "{}";
    const edits = JSON.parse(editsRaw);
    
    // Preparar datos actualizados
    const datosActualizados = {
      nombre,
      email,
      telefono,
      region,
      comuna
    };
    
    // Solo agregar contraseña si se proporcionó
    if (clave1) {
      datosActualizados.clave = clave1;
    }
    
    // Guardar la edición
    edits[window.usuarioActual.id] = datosActualizados;
    localStorage.setItem("usuariosEditados", JSON.stringify(edits));
    
    // También actualizar USERS para consistencia inmediata
    const users = JSON.parse(localStorage.getItem("USERS") || "[]");
    const index = users.findIndex(u => u.id === window.usuarioActual.id);
    if (index !== -1) {
      users[index] = { ...users[index], ...datosActualizados };
      localStorage.setItem("USERS", JSON.stringify(users));
    }

    mensajesDiv.innerHTML = `<div class="alert alert-success">✅ Usuario actualizado correctamente</div>`;

    // Redirigir después de un breve delay
    setTimeout(() => {
      window.location.href = "usuario_admin.html";
    }, 1500);
    
    return true;
    
  } catch (error) {
    console.error("Error al guardar:", error);
    mensajesDiv.innerHTML = `<div class="alert alert-danger">❌ Error al guardar los cambios</div>`;
    return false;
  }
}

// Datos de comunas (mantengo los mismos que tenías)
const comunasPorRegion = {
  "ari": ["Arica", "Camarones", "Putre", "General Lagos"],
  "tara": ["Iquique", "Alto Hospicio", "Pozo Almonte", "Camiña", "Colchane", "Huara", "Pica"],
  "anto": ["Antofagasta", "Mejillones", "Sierra Gorda", "Taltal", "Calama", "Ollagüe", "San Pedro de Atacama", "Tocopilla", "María Elena"],
  "ata": ["Copiapó", "Caldera", "Tierra Amarilla", "Chañaral", "Diego de Almagro", "Vallenar", "Alto del Carmen", "Freirina", "Huasco"],
  "coqui": ["La Serena", "Coquimbo", "Andacollo", "La Higuera", "Paiguano", "Vicuña", "Illapel", "Canela", "Los Vilos", "Salamanca", "Ovalle", "Combarbalá", "Monte Patria", "Punitaqui", "Río Hurtado"],
  "v": ["Valparaíso", "Casablanca", "Concón", "Juan Fernández", "Puchuncaví", "Quintero", "Viña del Mar", "Isla de Pascua", "Los Andes", "Calle Larga", "Rinconada", "San Esteban", "La Ligua", "Cabildo", "Papudo", "Petorca", "Zapallar", "Quillota", "Calera", "Hijuelas", "La Cruz", "Nogales", "San Antonio", "Algarrobo", "Cartagena", "El Quisco", "El Tabo", "Santo Domingo", "San Felipe", "Catemu", "Llaillay", "Panquehue", "Putaendo", "Santa María", "Quilpué", "Limache", "Olmué", "Villa Alemana"],
  "rm": ["Santiago", "Puente Alto", "Maipú", "Las Condes", "La Florida", "Vitacura", "Ñuñoa", "Recoleta", "Providencia", "La Cisterna", "Pudahuel", "San Bernardo", "Renca", "La Granja", "Cerro Navia", "Estación Central", "Lo Prado", "Macul", "Peñalolén", "San Miguel", "Pedro Aguirre Cerda", "La Pintana", "Quilicura", "Lo Espejo", "El Bosque", "Huechuraba", "Lo Barnechea", "San Joaquín", "La Reina"],
  "liber": ["Rancagua", "San Fernando", "Rengo", "Pichidegua", "Peumo", "Las Cabras", "Mostazal", "Codegua", "Requínoa", "Coltauco", "Graneros", "Machalí", "Olivar"],
  "maule": ["Talca", "Curicó", "Linares", "San Javier", "Parral", "Retiro", "Villa Alegre", "San Clemente", "Yerbas Buenas", "Colbún", "Longaví", "Cauquenes", "Pelluhue", "Chanco", "Constitución", "Empedrado", "Maule", "San Rafael", "Río Claro"],
  "ñuble": ["Chillán", "Bulnes", "Cobquecura", "Coelemu", "Coihueco", "Chillán Viejo", "El Carmen", "Ninhue", "Ñiquén", "Pemuco", "Pinto", "Portezuelo", "Quillón", "Quirihue", "Ránquil", "San Carlos", "San Fabián", "San Ignacio", "San Nicolás", "Treguaco"],
  "biobio": ["Concepción", "Talcahuano", "Penco", "Tomé", "Florida", "Hualpén", "Hualqui", "Santa Juana", "Lota", "Coronel", "San Pedro de la Paz", "Chiguayante", "Los Ángeles", "Cabrero", "Mulchén", "Nacimiento", "Laja", "San Rosendo", "Yumbel", "Alto Biobío", "Negrete"],
  "arau": ["Temuco", "Villarrica", "Angol", "Victoria", "Traiguén", "Curacautín", "Lonquimay", "Carahue", "Saavedra", "Pitrufquén", "Freire", "Gorbea", "Loncoche", "Pucón", "Vilcún", "Perquenco", "Melipeuco", "Cholchol", "Toltén", "Teodoro Schmidt", "Nueva Imperial", "Lautaro", "Cunco", "Padre Las Casas", "Galvarino", "Collipulli", "Ercilla", "Los Sauces", "Lumaco", "Purén", "Renaico"],
  "rios": ["Valdivia", "La Unión", "Panguipulli", "Futrono", "Río Bueno", "Lago Ranco", "Corral", "Paillaco", "Máfil", "Lanco", "Mariquina", "Los Lagos"],
  "lag": ["Puerto Montt", "Osorno", "Ancud", "Calbuco", "Castro", "Chaitén", "Chonchi", "Cochamó", "Curaco de Vélez", "Dalcahue", "Frutillar", "Fresia", "Futaleufú", "Hualaihué", "Llanquihue", "Los Muermos", "Maullín", "Palena", "Puerto Octay", "Puerto Varas", "Puqueldón", "Purranque", "Puyehue", "Queilén", "Quemchi", "Quellón", "Quinchao", "Río Negro", "San Juan de la Costa", "San Pablo"],
  "aysen": ["Coyhaique", "Aysén", "Cisnes", "Guaitecas", "Lago Verde", "Río Ibáñez", "Chile Chico", "Cochrane", "O'Higgins", "Tortel"],
  "maga": ["Punta Arenas", "Puerto Natales", "Río Verde", "San Gregorio", "Laguna Blanca", "Porvenir", "Primavera", "Timaukel", "Cabo de Hornos", "Antártica"]
};

function cambiarComunas() {
  const regionSelect = document.getElementById("region");
  const comunaSelect = document.getElementById("comuna");
  const region = regionSelect.value;

  // Limpiar el select de comunas
  comunaSelect.innerHTML = '<option value="">Seleccione una comuna</option>';

  if (region && comunasPorRegion[region]) {
    comunasPorRegion[region].forEach(comuna => {
      const option = document.createElement("option");
      option.value = comuna.toLowerCase().replace(/ /g, "-");
      option.textContent = comuna;
      comunaSelect.appendChild(option);
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  
  if (!id) {
    alert("No se especificó un ID de usuario");
    window.location.href = "usuario_admin.html";
    return;
  }

  // Buscar usuario en localStorage
  const users = JSON.parse(localStorage.getItem("USERS") || "[]");
  const user = users.find(u => u.id === id);
  
  if (!user) {
    alert("Usuario no encontrado");
    window.location.href = "usuario_admin.html";
    return;
  }

  // Rellenar formulario con datos existentes
  document.getElementById("nombre").value = user.nombre || "";
  document.getElementById("email").value = user.email || "";
  document.getElementById("telefono").value = user.telefono || "";
  
  // Cargar región y disparar cambio de comunas
  if (user.region) {
    document.getElementById("region").value = user.region;
    cambiarComunas(); // Cargar comunas de la región
    
    // Esperar un poco para que se carguen las comunas y luego seleccionar
    setTimeout(() => {
      if (user.comuna) {
        document.getElementById("comuna").value = user.comuna;
      }
    }, 100);
  }

  // Guardar usuario actual y original para usar en validarFormulario
  window.usuarioActual = user;
  window.usuarioOriginal = { ...user }; // Copia para resetear
  
  // Mostrar estado con el color correcto
  mostrarEstado(user.estado);
});