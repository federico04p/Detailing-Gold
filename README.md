# Detailing Gold – TP2

## Descripción del proyecto

Detailing Gold es una tienda online de productos para el cuidado y detailing automotor, desarrollada con React y Node.js.

Este proyecto corresponde al Trabajo Práctico 2 y tiene como objetivo implementar un backend propio, conectar el frontend mediante una API REST y desplegar la aplicación utilizando Docker y servicios en la nube.

## Tecnologías utilizadas

- React y Vite: desarrollo del frontend.
- Node.js y Express: desarrollo del backend.
- API REST y JSON: comunicación y transferencia de productos.
- Docker: creación de la imagen del backend.
- Git y GitHub: control de versiones.
- GitHub Actions: automatización de la construcción de la imagen Docker.
- Render: despliegue del backend.
- Vercel: despliegue del frontend.


## Enlaces del proyecto

- **Repositorio GitHub:** https://github.com/federico04p/Detailing-Gold
- **Tienda online (Vercel):** https://detailing-gold.vercel.app/
- **Backend (Render):** https://detailing-gold.onrender.com
- **Endpoint de productos:** https://detailing-gold.onrender.com/api/productos
- **Tablero Kanban:** https://github.com/users/federico04p/projects/1/views/1

## Funcionamiento

El frontend desarrollado en React obtiene los productos mediante una solicitud HTTP utilizando `fetch()` al endpoint del backend.

El backend desarrollado con Node.js y Express devuelve los productos en formato JSON.

La imagen Docker del backend se construye automáticamente mediante un flujo de GitHub Actions cuando se realizan cambios en la rama principal `main`.

## Estructura del proyecto

- `src/`: archivos del frontend React.
- `backend/`: servidor Node.js, endpoint de productos y Dockerfile.
- `.github/workflows/`: configuración de GitHub Actions.

## Autor

Federico Prosperi

Trabajo Práctico 2 – Detailing Gold.