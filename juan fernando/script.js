// Este archivo contiene la lógica JavaScript para validar el formulario.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario
        
        const isFormValid = validateForm();
        
        if (isFormValid) {
            document.getElementById('successMessage').textContent = '¡Registro exitoso!';
            form.reset();
        } else {
            document.getElementById('successMessage').textContent = '';
        }
    });
});

// Implementa aquí las funciones de validación.
function validateForm() {
    let isValid = true;

    // Obtener valores de los campos
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // Limpiar mensajes previos
    document.getElementById('usernameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';

    // Validación de Nombre de Usuario
    if (username === '') {
        document.getElementById('usernameError').textContent = 'El nombre de usuario es obligatorio.';
        isValid = false;
    } else if (username.length < 5) {
        document.getElementById('usernameError').textContent = 'El nombre de usuario debe tener al menos 5 caracteres.';
        isValid = false;
    }

    // Validación de Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('emailError').textContent = 'El email es obligatorio.';
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'El formato del email no es válido.';
        isValid = false;
    }

    // Validación de Contraseña
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (password === '') {
        document.getElementById('passwordError').textContent = 'La contraseña es obligatoria.';
        isValid = false;
    } else if (!passwordRegex.test(password)) {
        document.getElementById('passwordError').textContent = 'La contraseña debe tener al menos 8 caracteres, incluir una letra mayúscula y un número.';
        isValid = false;
    }

    return isValid;
}
