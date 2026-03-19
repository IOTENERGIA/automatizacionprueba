PROYECTO: Automatización Web y API - Demoblaze

1. DESCRIPCIÓN

Este proyecto contiene la automatización de escenarios funcionales sobre la plataforma Demoblaze, cubriendo pruebas web y pruebas API.

Se automatizaron los siguientes flujos:

PRUEBAS WEB
- Selección de productos
- Adición de productos al carrito
- Validación de productos en carrito
- Proceso de compra
- Validación de confirmación de compra

PRUEBAS API
- Registro de usuario nuevo
- Validación de usuario ya existente
- Login de usuario
- Validación de token de autenticación en la respuesta

2. REQUISITOS

- Node.js instalado
- npm instalado

3. INSTALACIÓN

Abrir la terminal en la carpeta del proyecto y ejecutar:

npm install

4. EJECUCIÓN

Modo interactivo:

npx cypress open

Archivos a ejecutar:

PRUEBAS WEB
- cypress/e2e/web/e2e_purchase.cy.js

PRUEBAS API
- cypress/e2e/api/features/creacion.feature

Modo headless:

npx cypress run

5. REPORTE DE EJECUCIÓN

El proyecto está configurado para generar reporte automático con Mochawesome.

Para generar el reporte ejecutar:

npx cypress run

Una vez finalizada la ejecución, el reporte podrá revisarse en la carpeta generada por el reporter:
- cypress/reports

6. ESTRUCTURA DEL PROYECTO

- cypress/e2e/web: contiene los casos de prueba web
- cypress/e2e/api/features: contiene los archivos feature para pruebas API
- cypress/fixtures: contiene los datos de entrada para pruebas web y API
- cypress/support: contiene commands
- cypress/support/step_definitions: contiene la implementación de pasos Cucumber para API

7. TECNOLOGÍAS UTILIZADAS

- Cypress
- JavaScript
- Cucumber Preprocessor
- Mochawesome Reporter

8. OBSERVACIONES

- Para los escenarios de creación de usuario se implementó generación dinámica de username cuando aplica, con el fin de evitar conflictos por usuarios repetidos.
- Algunas respuestas de la API no vienen en formato JSON estándar, por lo que las validaciones fueron adaptadas según la estructura real de la respuesta.
- Se recomienda ejecutar primero npm install antes de correr cualquier prueba.

9. REPOSITORIO

https://github.com/IOTENERGIA/automatizacionprueba