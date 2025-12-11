# Ejercicio número 1 de IA for devs

## Herramientas usadas:
- [Chat bot de microsoft (GPT-5)](https://copilot.microsoft.com/).
- [Chat generado](https://copilot.microsoft.com/shares/r2KrTR2v2EUbMAZvkAXHi).
- Los 4 pilares.
- Zero shot prompting.
- Formato Markdown.

## Prompt usado:

Eres un desarrollador de software experto en html y javascript.

Actualmente cuento con un **formulario WEB** para el registro de usuarios, el **formulario no cuenta con validaciones** actualmente y es de suma inportancia **aplicar verificaciones del lado del cliente** al formulario WEB.

Requiero que **apliques las validaciones correspondientes a cada uno de los campos editando el javascript** suministrado.

Las reglas de validación son las siguientes:
- Nombre de Usuario:
  - Obligatorio.
  - Debe tener al menos 5 caracteres.
- Email:
  - Obligatorio.
  - Debe tener un formato de email válido (Generar una expresión regular para realizar la validación).
- Contraseña:
  - Obligatoria.
  - Debe tener al menos 8 caracteres.
  - Debe contener una letra mayúscula y un número.

Los mensajes de error deben ser mostrados en dentro del div de error correspondiente al campo evaluado si falla la validación.

Si la validación de los campos es exitosa, debe mostrar un mensaje de éxito y limpiar los valores contenidos en el formulario.

El código HTML contenido dentro del archivo **index.html** es el siguiente:
```html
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
```

El código javascript contenido dentro del archivo **script.js** es el siguiente:
```js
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
```

Debes generar el código javascript necesario para realizar las validaciones.

Debe conservar la estructura del javascript suministrado.

No debe modificar el código HTML.

Todo el código debe ir en el mismo archivo javascript (script.js).

---
---

## Respuesta del chat bot:

Perfecto, aquí tienes el código completo de **script.js** con las validaciones implementadas según tus reglas. Mantengo la estructura original y agrego las funciones necesarias:

```js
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
```

### 🔎 Explicación rápida:
- **Nombre de Usuario**: obligatorio y mínimo 5 caracteres.
- **Email**: obligatorio y validado con expresión regular.
- **Contraseña**: obligatoria, mínimo 8 caracteres, al menos una mayúscula y un número.
- Los errores se muestran en el `div` correspondiente.
- Si todo es correcto, se muestra el mensaje de éxito y se limpia el formulario.

¿Quieres que además agregue validaciones **en tiempo real** (mientras el usuario escribe), o prefieres que solo se validen al enviar el formulario?
