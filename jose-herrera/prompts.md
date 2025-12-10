LLM: GLM-4.6

Prompt: Eres un experto en Javascript, html y css.
Tienes cómo objetivo agregar validaciones a un formulario con los siguientes requerimientos: 

Nombre de Usuario = Obligatorio. Debe tener al menos 5 caracteres.

Email = Obligatorio. Debe tener un formato de email válido.

Contraseña: Obligatoria. Debe tener al menos 8 caracteres. Debe contener una letra mayúscula y un número.

## Reglas:
- las validaciones y el código javascript deben ir en el archivo script.js.
- Los errores de validaciones deben tener un mensaje claro en el campo correspondiente
- Si todo es exitoso, se debe mostrar un mensaje exitoso en la parte superior, después de unos segundos debe desaparecer el mensaje.
Te comparto el esquema html, y el javascript donde debe quedar la implementación:

''' 
// Este archivo debe contener la lógica JavaScript para validar el formulario.

document.addEventListener('DOMContentLoaded', () => {
const form = document.getElementById('registrationForm');

form.addEventListener('submit', (e) => {
e.preventDefault(); // Previene el envío por defecto del formulario

// **AQUÍ VA LA LÓGICA DE VALIDACIÓN GENERADA POR IA**

// Ejemplo de lógica (debe ser reemplazada):
// const isFormValid = validateForm();

// if (isFormValid) {
// document.getElementById('successMessage').textContent = '¡Registro exitoso!';
// form.reset();
// } else {
// document.getElementById('successMessage').textContent = 'Por favor, corrige los errores en el formulario.';
// }
});
});

// Implementa aquí las funciones de validación.
// function validateForm() {
// // ...
// } 
'''

'''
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
'''
