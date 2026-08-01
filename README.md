# Fundación Impulsa Futuro

Página web demostrativa desarrollada para una capacitación básica de desarrollo web.

## Objetivo

Mostrar de manera práctica cómo se integran:

- HTML para la estructura.
- CSS para el diseño.
- JavaScript para la interacción.
- LocalStorage para guardar información en el navegador.
- GitHub para almacenar y publicar el proyecto.

## Secciones de la página

1. Menú de navegación.
2. Portada principal.
3. Información de la fundación.
4. Tarjetas de actividades.
5. Estadísticas de impacto.
6. Formulario de inscripción.
7. Lista de personas inscritas.
8. Pie de página.

## Archivos

- `index.html`: estructura y contenido.
- `styles.css`: diseño visual y adaptación a celulares.
- `script.js`: validación, registros y almacenamiento.
- `README.md`: explicación general del proyecto.

## Cómo abrir el proyecto

1. Descarga y descomprime la carpeta.
2. Abre `index.html` con un navegador.
3. Para modificar el código, abre la carpeta con Visual Studio Code.

## Prácticas sugeridas

- Cambiar el nombre de la fundación.
- Cambiar la misión y la visión.
- Agregar una nueva tarjeta de actividad.
- Cambiar los colores en `:root`.
- Agregar un campo de teléfono.
- Mostrar el número total de inscritos.

## Publicación con GitHub Pages

1. Crear un repositorio público.
2. Subir los cuatro archivos.
3. Entrar en `Settings`.
4. Seleccionar `Pages`.
5. Elegir `Deploy from a branch`.
6. Seleccionar la rama `main` y la carpeta `/root`.
7. Guardar y esperar a que aparezca el enlace público.

## Aclaración

LocalStorage guarda los registros únicamente en el navegador de cada persona.
Una aplicación real necesita un backend y una base de datos.


## Almacenamiento de inscripciones

Las inscripciones se guardan con `LocalStorage`. Esto significa que:

- Permanecen después de recargar o cerrar la página.
- Se guardan únicamente en el navegador y dispositivo utilizado.
- No se comparten automáticamente con otros usuarios.
- Para almacenamiento centralizado se necesita un backend y una base de datos.
