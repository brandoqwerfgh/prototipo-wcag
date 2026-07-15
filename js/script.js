const formulario = document.getElementById("loginForm");

if (formulario) {

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        const correo = document.getElementById("correo").value.trim();
        const password = document.getElementById("password").value.trim();

        const mensaje = document.getElementById("mensaje");

        mensaje.textContent = "";
        mensaje.classList.add("d-none");


        if (correo === "") {

            mostrarMensaje("Por favor, ingrese su correo electrónico.");

            return;

        }


        if (password === "") {

            mostrarMensaje("Por favor, ingrese su contraseña.");

            return;

        }
        window.location.href = "dashboard.html";


    });


}



function mostrarMensaje(texto){

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = texto;

    mensaje.classList.remove("d-none");

}