$(document).ready(function () {

    // Verificar sesión
    if (sessionStorage.getItem("login") !== "true") {
        window.location.href = "login.html";
        return;
    }

    // Mostrar usuario
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (usuario) {
        $("#nombreUsuario").html(
            `Hola, <strong>${usuario.nombre}</strong> 👋`
        );
    }

    // Crear saldo inicial si no existe
    if (localStorage.getItem("saldo") === null) {
        localStorage.setItem("saldo", 350000);
    }

    actualizarSaldo();

});

function actualizarSaldo() {

    const saldo = parseInt(localStorage.getItem("saldo")) || 0;

    $("#saldo").text(
        "$" + saldo.toLocaleString("es-CL")
    );

}

// Cerrar sesión
$("#btnCerrarSesion").click(function () {

    if (confirm("¿Deseas cerrar sesión?")) {

        sessionStorage.removeItem("login");

        window.location.href = "login.html";

    }

});