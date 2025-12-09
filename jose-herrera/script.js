// Este archivo contiene la lógica JavaScript para validar el formulario.

document.addEventListener("DOMContentLoaded", () => {
    // Referencias a los elementos del DOM
    const form = document.getElementById("registrationForm");
    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const usernameError = document.getElementById("usernameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const successMessage = document.getElementById("successMessage");

    // Función para limpiar todos los mensajes de error
    const clearErrors = () => {
        usernameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
    };

    // Función principal de validación del formulario
    const validateForm = () => {
        clearErrors(); // Limpiamos errores previos
        let isValid = true;

        // Validación del Nombre de Usuario
        const username = usernameInput.value.trim();
        if (username === "") {
            usernameError.textContent = "El nombre de usuario es obligatorio.";
            isValid = false;
        } else if (username.length < 5) {
            usernameError.textContent =
                "El nombre de usuario debe tener al menos 5 caracteres.";
            isValid = false;
        }

        // Validación del Email
        const email = emailInput.value.trim();
        const emailRegex = /^\S+@\S+\.\S+$/; // Expresión regular para email simple
        if (email === "") {
            emailError.textContent = "El email es obligatorio.";
            isValid = false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = "El formato del email no es válido.";
            isValid = false;
        }

        // Validación de la Contraseña
        const password = passwordInput.value;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasNumber = /[0-9]/.test(password);

        if (password === "") {
            passwordError.textContent = "La contraseña es obligatoria.";
            isValid = false;
        } else if (password.length < 8) {
            passwordError.textContent =
                "La contraseña debe tener al menos 8 caracteres.";
            isValid = false;
        } else if (!hasUpperCase || !hasNumber) {
            passwordError.textContent =
                "La contraseña debe contener al menos una letra mayúscula y un número.";
            isValid = false;
        }

        return isValid;
    };

    // Evento de envío del formulario
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario

        const isFormValid = validateForm();

        if (isFormValid) {
            // Si todo es exitoso, muestra el mensaje de éxito
            successMessage.textContent = "¡Registro exitoso!";
            successMessage.style.color = "green"; // Aseguramos que el color sea verde

            // Resetea el formulario
            form.reset();

            // Oculta el mensaje de éxito después de 3 segundos (3000 milisegundos)
            setTimeout(() => {
                successMessage.textContent = "";
            }, 3000);
        }
        // No es necesario un 'else', ya que los errores se muestran en los campos correspondientes
    });
});
