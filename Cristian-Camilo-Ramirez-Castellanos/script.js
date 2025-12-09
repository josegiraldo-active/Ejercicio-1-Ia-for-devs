// Función de utilidad para mostrar errores
const displayError = (elementId, message) => {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
};

// Función de utilidad para limpiar errores
const clearError = (elementId) => {
    displayError(elementId, '');
};

// --- Funciones de Validación de Campos ---

/**
 * Valida el campo Nombre de Usuario.
 * Reglas: Obligatorio y al menos 5 caracteres.
 */
const validateUsername = (username) => {
    const value = username.trim();
    clearError('usernameError');

    if (value.length === 0) {
        displayError('usernameError', 'El Nombre de Usuario es obligatorio.');
        return false;
    }
    if (value.length < 5) {
        displayError('usernameError', 'Debe tener al menos 5 caracteres.');
        return false;
    }
    return true;
};

/**
 * Valida el campo Email.
 * Reglas: Obligatorio y formato de email válido.
 */
const validateEmail = (email) => {
    const value = email.trim();
    clearError('emailError');
    
    // Expresión regular sugerida para email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value.length === 0) {
        displayError('emailError', 'El Email es obligatorio.');
        return false;
    }
    if (!emailRegex.test(value)) {
        displayError('emailError', 'El formato del Email no es válido.');
        return false;
    }
    return true;
};

/**
 * Valida el campo Contraseña.
 * Reglas: Obligatoria, al menos 8 caracteres, debe contener una mayúscula y un número.
 */
const validatePassword = (password) => {
    const value = password; // No trim() para contraseñas, ya que los espacios son válidos.
    clearError('passwordError');
    
    // RegEx: Mínimo 8 caracteres, al menos 1 mayúscula ([A-Z]), al menos 1 número ([0-9])
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/; 

    if (value.length === 0) {
        displayError('passwordError', 'La Contraseña es obligatoria.');
        return false;
    }
    if (value.length < 8) {
        displayError('passwordError', 'Debe tener al menos 8 caracteres.');
        return false;
    }
    if (!passwordRegex.test(value)) {
        displayError('passwordError', 'Debe contener al menos una letra mayúscula y un número.');
        return false;
    }
    return true;
};

// --- Función Principal de Validación del Formulario ---

function validateForm() {
    const usernameInput = document.getElementById('username').value;
    const emailInput = document.getElementById('email').value;
    const passwordInput = document.getElementById('password').value;
    
    // Ejecutamos todas las validaciones y usamos el operador AND para verificar si todas son ciertas.
    // Importante: No usar && de cortocircuito (e.g., validateA() && validateB()), 
    // ya que queremos que todas las funciones se ejecuten para mostrar todos los errores a la vez.
    const isUsernameValid = validateUsername(usernameInput);
    const isEmailValid = validateEmail(emailInput);
    const isPasswordValid = validatePassword(passwordInput);
    
    return isUsernameValid && isEmailValid && isPasswordValid;
}


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const successMessageElement = document.getElementById('successMessage');
    
    // Aseguramos que el mensaje de éxito esté limpio al cargar
    successMessageElement.textContent = '';
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario
        
        // **AQUÍ VA LA LÓGICA DE VALIDACIÓN GENERADA POR IA**
        
        // 1. Limpiar el mensaje de éxito/error general
        successMessageElement.textContent = '';

        // 2. Ejecutar la validación
        const isFormValid = validateForm();
        
        if (isFormValid) {
            successMessageElement.textContent = '¡Registro exitoso! 🎉';
            // Opcional: Envío asíncrono aquí, pero para el ejemplo, solo limpiamos.
            form.reset();
            
            // Limpiar errores individuales después del reset (solo para estar seguros)
            clearError('usernameError');
            clearError('emailError');
            clearError('passwordError');

        } else {
            successMessageElement.textContent = 'Por favor, corrige los errores en el formulario.';
            // El color de este mensaje ya es verde por el estilo en index.html, 
            // pero lo dejamos para indicar que es el mensaje de estado general.
        }
    });
    
    // Opcional: Agregar validación en tiempo real (al perder el foco) para mejorar la UX
    document.getElementById('username').addEventListener('blur', (e) => validateUsername(e.target.value));
    document.getElementById('email').addEventListener('blur', (e) => validateEmail(e.target.value));
    document.getElementById('password').addEventListener('blur', (e) => validatePassword(e.target.value));
});