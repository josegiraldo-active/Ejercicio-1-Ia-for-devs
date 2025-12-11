// Este archivo debe contener la lógica JavaScript para validar el formulario.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMessage = document.getElementById('successMessage');

    // Función para limpiar todos los mensajes de error
    function clearErrors() {
        usernameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        successMessage.textContent = '';
    }

    // --- Funciones de Validación Específicas ---

    function validateUsername(username) {
        if (username.length < 5) {
            usernameError.textContent = 'El nombre de usuario debe tener al menos 5 caracteres.';
            return false;
        }
        usernameError.textContent = '';
        return true;
    }

    function validateEmail(email) {
        // Expresión Regular simple para formato de email: 'texto@texto.dominio'
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
        if (!emailRegex.test(email)) {
            emailError.textContent = 'El formato del correo electrónico no es válido.';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    function validatePassword(password) {
        const minLength = 8;
        // Regex para al menos una mayúscula
        const uppercaseRegex = /[A-Z]/;
        // Regex para al menos un número
        const numberRegex = /[0-9]/;

        let isValid = true;
        let errorMessage = '';

        if (password.length < minLength) {
            isValid = false;
            errorMessage += 'Debe tener al menos 8 caracteres. ';
        }

        if (!uppercaseRegex.test(password)) {
            isValid = false;
            errorMessage += 'Debe contener al menos una letra mayúscula. ';
        }

        if (!numberRegex.test(password)) {
            isValid = false;
            errorMessage += 'Debe contener al menos un número.';
        }

        passwordError.textContent = errorMessage;
        return isValid;
    }

    // --- Función de Validación Principal del Formulario ---

    function validateForm() {
        // Limpiar mensajes de éxito antes de revalidar
        successMessage.textContent = ''; 
        
        const isUsernameValid = validateUsername(usernameInput.value.trim());
        const isEmailValid = validateEmail(emailInput.value.trim());
        const isPasswordValid = validatePassword(passwordInput.value);

        // El formulario es válido solo si TODOS los campos son válidos
        return isUsernameValid && isEmailValid && isPasswordValid;
    }

    // --- Manejo del Evento Submit ---

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario
        clearErrors(); // Limpiar errores previos

        const isFormValid = validateForm();
        
        if (isFormValid) {
            // Mostrar mensaje de éxito
            successMessage.textContent = '¡Registro exitoso! Todos los datos son correctos.';
            
            // Limpiar todos los campos del formulario
            form.reset();
            
            // Opcional: enfocar el primer campo después de limpiar
            usernameInput.focus(); 
        } else {
            // Mostrar un mensaje de error general (aunque ya se muestran los específicos)
            successMessage.textContent = 'Por favor, corrige los errores marcados en rojo.';
            // Asegurarse de que el mensaje de error sea rojo si se usa successMessage para errores.
            // En este caso, lo dejamos en verde/blanco porque los errores se muestran en los divs específicos.
        }
    });

    // Opcional: Añadir validación en tiempo real al salir del campo
    usernameInput.addEventListener('blur', () => validateUsername(usernameInput.value.trim()));
    emailInput.addEventListener('blur', () => validateEmail(emailInput.value.trim()));
    passwordInput.addEventListener('blur', () => validatePassword(passwordInput.value));
});