const STORAGE_KEY = "uniregistro_usuarios";

const REGEX = {
  nombre: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  telefono: /^\d{10}$/,
  password: /.{6,}/,
};

function obtenerUsuarios() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function guardarUsuarios(usuarios) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
}

function agregarUsuario(usuario) {
  const usuarios = obtenerUsuarios();
  usuario.id = Date.now();
  usuarios.push(usuario);
  guardarUsuarios(usuarios);
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registroForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      limpiarErrores();

      if (!validarFormulario()) return;

      const usuario = {
        nombreCompleto: document.getElementById("nombreCompleto").value.trim(),
        email: document.getElementById("email").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        password: document.getElementById("password").value,
      };

      agregarUsuario(usuario);
      window.location.href = "usuarios.html";
    });
  }

  const btnVolver = document.getElementById("btnVolver");
  if (btnVolver) {
    btnVolver.addEventListener("click", function () {
      window.location.href = "index.html";
    });
  }

  renderizarTabla();
});

function validarFormulario() {
  let valido = true;

  const nombre = document.getElementById("nombreCompleto").value.trim();
  if (!REGEX.nombre.test(nombre)) {
    mostrarError("errorNombre", "Solo letras y espacios, mínimo 3 caracteres.");
    valido = false;
  }

  const email = document.getElementById("email").value.trim();
  if (!REGEX.email.test(email)) {
    mostrarError(
      "errorEmail",
      "Formato de correo inválido. Ejemplo: usuario@dominio.com",
    );
    valido = false;
  }

  const telefono = document.getElementById("telefono").value.trim();
  if (!REGEX.telefono.test(telefono)) {
    mostrarError(
      "errorTelefono",
      "Debe tener exactamente 10 dígitos numéricos.",
    );
    valido = false;
  }

  const password = document.getElementById("password").value;
  if (!REGEX.password.test(password)) {
    mostrarError("errorPassword", "Mínimo 6 caracteres.");
    valido = false;
  }

  const confirmPassword = document.getElementById("confirmPassword").value;
  if (password !== confirmPassword) {
    mostrarError("errorConfirm", "Las contraseñas no coinciden.");
    valido = false;
  }

  return valido;
}

function mostrarError(elementoId, mensaje) {
  const el = document.getElementById(elementoId);
  if (el) {
    el.textContent = mensaje;
  }
}

function limpiarErrores() {
  document.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
}

function renderizarTabla() {
  const tbody = document.getElementById("usuariosTableBody");
  const sinUsuarios = document.getElementById("sinUsuarios");
  const tablaContainer = document.getElementById("tablaContainer");

  if (!tbody || !sinUsuarios || !tablaContainer) return;

  const usuarios = obtenerUsuarios();

  if (usuarios.length === 0) {
    sinUsuarios.classList.remove("d-none");
    tablaContainer.classList.add("d-none");
    return;
  }

  sinUsuarios.classList.add("d-none");
  tablaContainer.classList.remove("d-none");

  tbody.innerHTML = usuarios
    .map(
      (u) => `
      <tr>
        <td>${escHtml(u.nombreCompleto)}</td>
        <td>${escHtml(u.email)}</td>
        <td>${escHtml(u.telefono)}</td>
      </tr>
    `,
    )
    .join("");
}

function escHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}