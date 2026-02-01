document.addEventListener("DOMContentLoaded", () => {

    // Botón de alerta
    document.getElementById("btnAlerta").addEventListener("click", () => {
        alert("Este proyecto demuestra el uso de Bootstrap y JavaScript.");
    });

    // Validación del formulario
    const form = document.getElementById("formContacto");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valido = true;

        const nombre = document.getElementById("nombre");
        const correo = document.getElementById("correo");
        const mensaje = document.getElementById("mensaje");

        validarCampo(nombre, nombre.value.trim() !== "");
        validarCampo(correo, validarEmail(correo.value));
        validarCampo(mensaje, mensaje.value.trim() !== "");

        if (document.querySelectorAll(".is-invalid").length === 0) {
            alert("Formulario enviado correctamente.");
            form.reset();
        }
    });

    function validarCampo(input, condicion) {
        if (!condicion) {
            input.classList.add("is-invalid");
            input.classList.remove("is-valid");
        } else {
            input.classList.remove("is-invalid");
            input.classList.add("is-valid");
        }
    }

    function validarEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});
