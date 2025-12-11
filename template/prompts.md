IA usada: Gemini

Técnicas

Vas a simular que eres un desarrollador experto en Javascript, HTML y CSS.

El objetivo es que cress un formulario con 3 campos principales, donde todos son obligatorios para el envío exitoso del formulario: 
-Nombre de usuario -> mínimo 5 caracteres
-Correo Electrónico -> Formato válido de email
-Contraseña -> Mínimo 8 caracteres, con al menos una mayúscula y un número

Si alguna de estas validaciones falla, debes de mostrar un mensaje de error claro en color rojo en el div de error correspondiente a cada campo si no cumple con los requisitos.

Si todo está ok, el formulario debe de mostrar un mensaje de éxito (#successMessage) y limpiar todos los fields. 

Asegurate que todos los campos queden bien alineados en el centro, pon un titulo a la página que se llame: 'Ejercicio 1', debajo de este los 3 campos y de ultimo el botón para enviar y validar el formulario

El código va a estar separado en dos archivos los cuales te voy a proporcionar, el index.html que va a contener todo el html y un scripts.js que va a contener todas las validaciones necesarias.

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario de Registro</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input[type="text"], input[type="email"], input[type="password"] {
            width: 100%;
            padding: 8px;
            box-sizing: border-box;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
        .error { color: red; font-size: 0.9em; margin-top: 5px; }
    </style>
</head>
<body>
    <h1>Registro de Usuario</h1>
    <form id="registrationForm">
        <div class="form-group">
            <label for="username">Nombre de Usuario:</label>
            <input type="text" id="username" name="username">
            <div id="usernameError" class="error"></div>
        </div>

        <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email">
            <div id="emailError" class="error"></div>
        </div>

        <div class="form-group">
            <label for="password">Contraseña:</label>
            <input type="password" id="password" name="password">
            <div id="passwordError" class="error"></div>
        </div>

        <button type="submit">Registrar</button>
        <div id="successMessage" class="error" style="color: green;"></div>
    </form>

    <script src="script.js"></script>
</body>
</html>

// Este archivo debe contener la lógica JavaScript para validar el formulario.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario
        
        // **AQUÍ VA LA LÓGICA DE VALIDACIÓN GENERADA POR IA**
        
        // Ejemplo de lógica (debe ser reemplazada):
        // const isFormValid = validateForm();
        
        // if (isFormValid) {
        //     document.getElementById('successMessage').textContent = '¡Registro exitoso!';
        //     form.reset();
        // } else {
        //     document.getElementById('successMessage').textContent = 'Por favor, corrige los errores en el formulario.';
        // }
    });
});

// Implementa aquí las funciones de validación.
// function validateForm() {
//    // ...
// }
 