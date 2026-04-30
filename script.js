
let puntosActuales = 0;
let saldoTotal = 0;

window.onload = function () {
  saldoTotal = parseFloat(localStorage.getItem("saldoBioWallet")) || 0;
  actualizarSaldo();
};

function iniciarSesion() {
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("loginMensaje");

  if (usuario === "socio" && password === "12345") {
    document.getElementById("loginView").style.display = "none";
    document.getElementById("appView").style.display = "flex";
    mostrarSeccion("inicio");
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos.";
  }
}

function cerrarSesion() {
  document.getElementById("usuario").value = "";
  document.getElementById("password").value = "";
  document.getElementById("loginMensaje").textContent = "";

  document.getElementById("appView").classList.add("hidden");
  document.getElementById("loginView").classList.remove("hidden");
}

function mostrarSeccion(id) {
  const secciones = document.querySelectorAll(".section");

  secciones.forEach(function (seccion) {
    seccion.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function convertirActividad() {
  const kilometros = parseFloat(document.getElementById("kilometros").value);

  if (isNaN(kilometros) || kilometros <= 0) {
    document.getElementById("mensajeActividad").textContent =
      "Ingrese una cantidad válida de kilómetros.";
    return;
  }

  const factor = generarFactorAleatorio();
  puntosActuales = kilometros * factor;

  document.getElementById("factor").textContent = factor.toFixed(2);
  document.getElementById("puntos").textContent = puntosActuales.toFixed(2);

  document.getElementById("mensajeActividad").textContent =
    "Actividad convertida correctamente.";
}

function generarFactorAleatorio() {
  return Math.random() * (5.0 - 1.5) + 1.5;
}

function guardarPuntos() {
  if (puntosActuales <= 0) {
    document.getElementById("mensajeActividad").textContent =
      "Primero debe convertir una actividad antes de guardar puntos.";
    return;
  }

  saldoTotal += puntosActuales;

  localStorage.setItem("saldoBioWallet", saldoTotal.toFixed(2));

  actualizarSaldo();

  document.getElementById("mensajeActividad").textContent =
    "Los puntos fueron guardados en el saldo histórico.";

  document.getElementById("kilometros").value = "";
  document.getElementById("factor").textContent = "--";
  document.getElementById("puntos").textContent = "0.00";

  puntosActuales = 0;
}

function actualizarSaldo() {
  document.getElementById("saldoTotal").textContent = saldoTotal.toFixed(2);
}

function verEstado() {
  let mensaje = "";

  if (saldoTotal > 500) {
    mensaje = "¡Excelente! Eres un atleta Pro, tienes " + saldoTotal.toFixed(2) + " puntos.";
  } else {
    mensaje = "Sigue esforzándote, tu saldo actual es " + saldoTotal.toFixed(2) + " puntos.";
  }

  document.getElementById("mensajeEstado").textContent = mensaje;
  mostrarSeccion("estado");
}

function resetearSaldo() {
  const confirmar = confirm("¿Deseas borrar el historial de puntos?");

  if (confirmar) {
    saldoTotal = 0;
    puntosActuales = 0;

    localStorage.removeItem("saldoBioWallet");

    actualizarSaldo();

    document.getElementById("factor").textContent = "--";
    document.getElementById("puntos").textContent = "0.00";
    document.getElementById("kilometros").value = "";

    alert("Historial borrado, comienza de nuevo.");
  }
}