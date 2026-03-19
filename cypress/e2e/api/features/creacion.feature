Feature: Validacion de usuarios por API

Scenario: Crear un usuario nuevo
    Given crea un nuevo usuario desde el endpoint "/signup" usando el fixture "apidata" y la data "NewLogin"
    Then el sistema debe responder con un codigo 200

Scenario: Validar usuario existente
    Given crea un usuario existente desde el endpoint "/signup" usando el fixture "apidata" y la data "NewLogin"
    Then el sistema debe responder con un codigo 200
    And la respuesta debe mostrar el mensaje "This user already exist."

Scenario: Logueo correcto
    Given loguea un usuario desde el endpoint "/login" usando el fixture "apidata" y la data "NewLogin"
    Then el sistema debe responder con un codigo 200
    And la respuesta debe contener un token de autenticacion

Scenario: Logueo inccorrecto
    Given loguea un usuario con un password erroneo desde el endpoint "/login" usando el fixture "apidata" y la data "FailPass"
    Then el sistema debe responder con un codigo 200
    And la respuesta debe mostrar el mensaje "Wrong password."

Scenario: Logueo usuario inexistente
    Given loguea un usuario inexistente desde el endpoint "/login" usando el fixture "apidata" y la data "FailUser"
    Then el sistema debe responder con un codigo 200
    And la respuesta debe mostrar el mensaje "User does not exist."