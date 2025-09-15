function validarFormulario() {
  let errores = [];
// con esto obtenemos la variable
  let nombre = document.getElementById("nombre").value.trim(); 
  let email = document.getElementById("email").value.trim();
  let clave1 = document.getElementById("clave1").value;
  let clave2 = document.getElementById("clave2").value;

  // Validar nombre
  if (nombre === "") {
    errores.push("El nombre no puede estar vacío.");
  }

  // Validar correo
  if (!email.includes("@")) {
    errores.push("El correo electrónico no es válido.");
  }

  // Validar contraseña
  if (clave1.length < 6) {
    errores.push("La contraseña debe tener al menos 6 caracteres.");
  }

  // Confirmar contraseña
  if (clave1 !== clave2) {
    errores.push("Las contraseñas no coinciden.");
  }

  // Mostrar mensajes
  let mensajesDiv = document.getElementById("mensajes");
  mensajesDiv.innerHTML = "";

  if (errores.length > 0) {
    mensajesDiv.innerHTML = `<div class="alert alert-danger"><ul><li>${errores.join("</li><li>")}</li></ul></div>`;
  } else {
    mensajesDiv.innerHTML = `<div class="alert alert-success">✅ Registro exitoso</div>`;
  }
  
  // Crear usuario nuevo
  const nuevoUsuario = {
    fecha: new Date().toISOString().slice(0, 10), // fecha actual YYYY-MM-DD
    id: "USR" + Date.now(), // id único basado en timestamp
    nombre: nombre,
    email: email,
    estado: "Pendiente", // por defecto
    monto: 0 // o lo que quieras
  };

  // Obtener lista guardada
  const usuariosExtra = JSON.parse(localStorage.getItem("usuariosExtra") || "[]");

  // Agregar usuario
  usuariosExtra.push(nuevoUsuario);

  // Guardar en localStorage
  localStorage.setItem("usuariosExtra", JSON.stringify(usuariosExtra));

  // Redirigir a la lista de usuarios
  setTimeout(() => {
    window.location.href = "usuario_admin.html";
  }, 1000);
}
const comunasPorRegion = {
   "ari": ["Arica", "Camarones", "Putre", "General Lagos"],
  "tara": ["Iquique", "Alto Hospicio", "Pozo Almonte", "Camiña", "Colchane", "Huara", "Pica"],
  "anto": ["Antofagasta", "Mejillones", "Sierra Gorda", "Taltal", "Calama", "Ollagüe", "San Pedro de Atacama", "Tocopilla", "María Elena"],
  "ata": ["Copiapó", "Caldera", "Tierra Amarilla", "Chañaral", "Diego de Almagro", "Vallenar", "Alto del Carmen", "Freirina", "Huasco"],
  "coqui": ["La Serena", "Coquimbo", "Andacollo", "La Higuera", "Paiguano", "Vicuña", "Illapel", "Canela", "Los Vilos", "Salamanca", "Ovalle", "Combarbalá", "Monte Patria", "Punitaqui", "Río Hurtado"],
  "v": ["Valparaíso", "Casablanca", "Concón", "Juan Fernández", "Puchuncaví", "Quintero", "Viña del Mar", "Isla de Pascua", "Los Andes", "Calle Larga", "Rinconada", "San Esteban", "La Ligua", "Cabildo", "Papudo", "Petorca", "Zapallar", "Quillota", "Calera", "Hijuelas", "La Cruz", "Nogales", "San Antonio", "Algarrobo", "Cartagena", "El Quisco", "El Tabo", "Santo Domingo", "San Felipe", "Catemu", "Llaillay", "Panquehue", "Putaendo", "Santa María", "Quilpué", "Limache", "Olmué", "Villa Alemana"],
  "rm": ["Santiago", "Puente Alto", "Maipú", "Las Condes", "La Florida", "Vitacura", "Ñuñoa", "Recoleta", "Providencia", "La Cisterna", "Pudahuel", "San Bernardo", "Renca", "La Granja", "Cerro Navia", "Estación Central", "Lo Prado", "Macul", "Peñalolén", "San Miguel", "Pedro Aguirre Cerda", "La Pintana", "Quilicura", "Lo Espejo", "El Bosque", "Huechuraba", "Lo Barnechea", "San Joaquín", "Maipú", "La Reina", "Ñuñoa", "Vitacura"],
  "liber": ["Rancagua", "San Fernando", "Rengo", "Pichidegua", "Peumo", "Las Cabras", "Mostazal", "Codegua", "Requínoa", "Coltauco", "Graneros", "Machalí", "Olivar", "Pichidegua", "Peumo", "Las Cabras", "Mostazal", "Codegua", "Requínoa", "Coltauco", "Graneros", "Machalí", "Olivar"],
  "maule": ["Talca", "Curicó", "Linares", "San Javier", "Parral", "Retiro", "Villa Alegre", "San Clemente", "Yerbas Buenas", "Colbún", "Longaví", "Cauquenes", "Pelluhue", "Chanco", "Constitución", "Empedrado", "Maule", "San Rafael", "Río Claro", "San Clemente", "San Javier", "Colbún", "Longaví", "Parral", "Retiro", "Villa Alegre", "Yerbas Buenas", "Colbún", "Longaví", "Parral", "Retiro", "Villa Alegre", "Yerbas Buenas"],
  "ñuble": ["Chillán", "Bulnes", "Cobquecura", "Coelemu", "Coihueco", "Chillán Viejo", "El Carmen", "Ninhue", "Ñiquén", "Pemuco", "Pinto", "Portezuelo", "Quillón", "Quirihue", "Ránquil", "San Carlos", "San Fabián", "San Ignacio", "San Nicolás", "Treguaco"],
  "biobio": ["Concepción", "Talcahuano", "Penco", "Tomé", "Florida", "Hualpén", "Hualqui", "Santa Juana", "Lota", "Coronel", "San Pedro de la Paz", "Chiguayante", "Los Ángeles", "Cabrero", "Mulchén", "Nacimiento", "Laja", "San Rosendo", "Yumbel", "Alto Biobío", "Cabrero", "Laja", "Mulchén", "Nacimiento", "Negrete", "San Rosendo", "Yumbel", "Alto Biobío", "Cabrero", "Laja", "Mulchén", "Nacimiento", "Negrete", "San Rosendo", "Yumbel"],
  "arau": ["Temuco", "Villarrica", "Angol",
      "Victoria", "Traiguén", "Curacautín",
      "Lonquimay", "Carahue", "Saavedra", 
      "Pitrufquén", "Freire", "Gorbea", 
      "Loncoche", "Pucón", "Vilcún", 
      "Perquenco", "Melipeuco", "Cholchol", 
      "Toltén", "Teodoro Schmidt", "Nueva Imperial", 
      "Lautaro","Cunco","Padre Las Casas",
      "Galvarino","Collipulli","Ercilla",
      "Lonquimay","Los Sauces", "Lumaco",
      "Purén","Reinaco"],
  "rios": ["Valdivia", "La Unión","Panguipulli","Futrono","Río Bueno",
      "Lago Ranco", "Corral", "Paillaco","Máfil","Lanco","Mariquina","Los Lagos"],
  "lag": ["Puerto Montt", "Osorno","Ancud","Calbuco",
      "Castro","Chaitén","Chonchi","Cochamó", "Curaco de Vélez",
      "Dalcahue","Frutillar","Fresia","Futaleufú","Hualaihué",
      "Llanquihue","Los Muermos", "Maullín","Palena","Puerto Octay",
      "Puerto Varas", "Puqueldón","Purranque","Puyehue","Queilén",
      "Quemchi","Quellón","Quinchao","Río Negro","San Juan de la Costa",
      "San Pablo"],
  "aysen": ["Coyhaique", "Aysén","Cisnes","Guaitecas","Lago Verde",
      "Coyhaique","Río Ibáñez","Chile Chico","Cochrane","O'Higgins","Tortel"],
  "maga": ["Punta Arenas", "Puerto Natales","Río Verde","San Gregorio",
    "Laguna Blanca","Porvenir","Primavera","Timaukel","Natales",
    "Cabo de Hornos","Antártica"]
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
