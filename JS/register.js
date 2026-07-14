$(function () {

    $("#registerForm").submit(function (e) {

        e.preventDefault();

        const usuario = {

            nombre: $("#nombre").val(),

            correo: $("#correo").val(),

            password: $("#password").val()

        };

        localStorage.setItem("usuario", JSON.stringify(usuario));

        alert("Cuenta creada correctamente.");

        window.location.href = "login.html";

    });

});