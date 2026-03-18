PROYECTO: Automatización flujo de compra - Demoblaze

1. DESCRIPCIÓN

Este proyecto contiene la automatización del flujo de compra en la página:
https://www.demoblaze.com/

El flujo incluye:
- Selección de productos
- Adición al carrito
- Validación de productos en carrito
- Proceso de compra
- Validación de confirmación

2. REQUISITOS

- Node.js instalado
- npm instalado

3. INSTALACIÓN

Abrir la terminal en la carpeta del proyecto y ejecutar:

npm install

4. EJECUCIÓN

Modo interactivo:

npx cypress open

Seleccionar el archivo:
purchase-flow.cy.js

Modo headless:

npx cypress run

5. ESTRUCTURA DEL PROYECTO

- cypress/e2e: contiene los casos de prueba
- cypress/fixtures: datos de entrada
- cypress/support: commands personalizados

6. TECNOLOGÍAS UTILIZADAS

- Cypress
- JavaScript