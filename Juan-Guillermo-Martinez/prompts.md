

# IA - Gemini

## Prompt 
Actúa como un desarrollador de software especializado en front-end, experto en HTML, CSS y Javascript.

Tu tarea es crear/modificar un formulario de registro teniendo en cuenta los archivos existentes, debes revisar e implementar los cambios necesarios para cumplir con los requisitos solicitados.

Requisitos:
 1. El formulario debe contar con 3 campos: Nombre de usuario, email y contraseña.
 2. Nombre de usuario: Campo obligatorio y debe al menos tener 5 caracteres.
 3. Email: Campo obligatorio y debe tener un formato de email válido.
 4. Contraseña: Campo obligatorio, debe al menos tener 8 caracteres y debe contener una letra mayúscula y un número.
 
Requerimientos adicionales: 
 A. El código de validación debe insertarse y ejecutarse en el archivo script.js.
 B. Asegúrate de mostrar un mensaje de error claro en color rojo en el div de error correspondiente a cada campo si la validación falla.
 C. Si la validación es exitosa, el formulario debe mostrar un mensaje de éxito (#successMessage) y limpiarse.
 
## Archivos iniciales index.html y script.js fueron adjuntos

## Prompt - Self refinement
Revisa las validaciones anteriores, hay algunas observaciones:
1. Cada vez que presione el botón "Registrar" debe validar si cada campo cumple con los requerimientos y mostrar si es erroneo o no.
2. Valida que solo se muestre un mensaje de éxito (#successMessage) y no un mensaje general de error, además de que el mensaje se vea antes de hacer un reset al formulario.

