$(document).ready(function () {

    $("#loginForm").submit(function (e) {

        e.preventDefault();

        // Obtener usuario guardado
        let usuario = JSON.parse(localStorage.getItem("usuario"));

        if (usuario == null) {

            alert("Primero debes crear una cuenta.");

            window.location.href = "register.html";

            return;
        }

        let correo = $("#correo").val().trim();
        let password = $("#password").val().trim();

        if (
            correo === usuario.correo &&
            password === usuario.password
        ) {

            sessionStorage.setItem("login", "true");

            window.location.href = "menu.html";

        } else {

            alert("Correo o contraseña incorrectos.");

        }

    });

});