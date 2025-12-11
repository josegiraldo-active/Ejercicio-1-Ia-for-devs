// Este archivo debe contener la lógica JavaScript para validar el formulario.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    // Función de utilidad para mostrar errores
    const setError = (elementId, message) => {
        const errorElement = document.getElementById(elementId + 'Error');
        errorElement.textContent = message;
    };

    // Función de utilidad para limpiar errores
    const clearErrors = (fields) => {
        fields.forEach(field => {
            setError(field, '');
        });
        // Siempre limpiar el mensaje de éxito/error general al iniciar una nueva validación
        document.getElementById('successMessage').textContent = ''; 
    };

    // Función principal de validación
    const validateForm = () => {
        let isValid = true;
        clearErrors(['username', 'email', 'password']); // Limpiar mensajes de error previos

        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // 1. Validar Nombre de Usuario (Obligatorio, al menos 5 caracteres)
        if (username === '') {
            setError('username', 'El nombre de usuario es obligatorio.');
            isValid = false;
        } else if (username.length < 5) {
            setError('username', 'El nombre de usuario debe tener al menos 5 caracteres.');
            isValid = false;
        }

        // 2. Validar Email (Obligatorio, formato válido)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            setError('email', 'El email es obligatorio.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            setError('email', 'Por favor, introduce un formato de email válido (ej: usuario@dominio.com).');
            isValid = false;
        }

        // 3. Validar Contraseña (Obligatorio, >= 8 caracteres, 1 mayúscula, 1 número)
        const passwordMinLength = 8;
        const passwordHasUpperCase = /[A-Z]/.test(password);
        const passwordHasNumber = /[0-9]/.test(password);

        if (password === '') {
            setError('password', 'La contraseña es obligatoria.');
            isValid = false;
        } else if (password.length < passwordMinLength) {
            setError('password', `La contraseña debe tener al menos ${passwordMinLength} caracteres.`);
            isValid = false;
        } else if (!passwordHasUpperCase) {
            setError('password', 'La contraseña debe contener al menos una letra mayúscula.');
            isValid = false;
        } else if (!passwordHasNumber) {
            setError('password', 'La contraseña debe contener al menos un número.');
            isValid = false;
        }

        return isValid;
    };
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario
        
        const isFormValid = validateForm();
        
        if (isFormValid) {
            // OBS. 2: Mostrar el mensaje de éxito ANTES de limpiar el formulario (reset)
            document.getElementById('successMessage').textContent = '✅ ¡Registro exitoso! Los datos son válidos.';
            
            // OBS. 2: Limpiar el formulario DESPUÉS de mostrar el mensaje
            form.reset(); 
        } else {
            // OBS. 2: Eliminar el mensaje general de error.
            // Solo se muestra el mensaje de error específico por campo (gestionado en validateForm).
            // La línea document.getElementById('successMessage').textContent = '...' ya no es necesaria aquí.
        }
    });
});