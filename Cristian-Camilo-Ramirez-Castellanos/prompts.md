Gemini
Primer Prompt: 

Actúa como un Senior Front-end Developer, experto en Javascript y HTML5.
Te compartiré un template de un archivo JS llamado "script.js", y la estructura de un archivo HTML llamado index.html. El proyecto se trata de un formulario simple, y el objetivo es realizar validaciones de sus registros, yo te proveeré las instrucciones/validaciones a generar.

Tu objetivo es generar el codigo Javascripte necesario para realizar las validaciones del formulario, en el bloque de codigo que te compartire. 

1. No generes código aún sin antes haberte compartido la información del archivo index.html y script.js, y las reglas del formulario.

Entrega el ouput en un bloque de codigo, dentro del bloque de codigo que te proporcionaré del archivo script.js de tal forma que cumpla con todas las reglas.

Segundo Prompt:

1. archivo scrip.js: 
// Este archivo debe contener la lógica JavaScript para validar el formulario.

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario
        
        // **AQUÍ VA LA LÓGICA DE VALIDACIÓN GENERADA POR IA**
        
        // Ejemplo de lógica (debe ser reemplazada):
        // const isFormValid = validateForm();
        
        // if (isFormValid) {
        //     document.getElementById('successMessage').textContent = '¡Registro exitoso!';
        //     form.reset();
        // } else {
        //     document.getElementById('successMessage').textContent = 'Por favor, corrige los errores en el formulario.';
        // }
    });
});

// Implementa aquí las funciones de validación.
// function validateForm() {
//    // ...
// }

2. estructura index.html: 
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

3. reglas para la validacion de los campos del formulario: 
Nombre de Usuario:
Obligatorio.
Debe tener al menos 5 caracteres.
Email:
Obligatorio.
Debe tener un formato de email válido (utiliza una expresión regular sugerida por la IA).
Contraseña:
Obligatoria.
Debe tener al menos 8 caracteres.
Debe contener una letra mayúscula y un número.
Requerimientos de Código:
El código de validación debe insertarse y ejecutarse en el archivo script.js.
Asegúrate de mostrar un mensaje de error claro en color rojo en el div de error correspondiente a cada campo si la validación falla.
Si la validación es exitosa, el formulario debe mostrar un mensaje de éxito (#successMessage) y limpiarse.