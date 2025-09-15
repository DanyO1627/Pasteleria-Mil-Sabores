function validarForm2() {
  const nombre = document.getElementById("email").value.trim().toLowerCase();
  const clave = document.getElementById("password").value.trim();
  const mensajes = document.getElementById("mensajes");

  mensajes.innerHTML = ""; // Limpiar mensajes anteriores

  if (nombre === "administrador" && clave === "123456") {
    mensajes.innerHTML = `<div class="alert alert-success mt-3">Bienvenido, administrador</div>`;

    // Redireccionar al panel del administrador después de 1 segundo
    setTimeout(() => {
      window.location.href = "../html/home_admin.html"; // Asegúrate de que esta ruta sea correcta
    }, 1000);

  } else if (nombre && clave) {
    mensajes.innerHTML = `<div class="alert alert-success mt-3">Bienvenido, ${nombre}</div>`;

    // Redirigir a la página principal
    setTimeout(() => {
      window.location.href = "../html/index.html";
    }, 1000);

  } else {
    mensajes.innerHTML = `<div class="alert alert-danger mt-3">Debes completar usuario y contraseña</div>`;
  }
}
