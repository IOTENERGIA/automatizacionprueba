import { Given, Then } from  "@badeball/cypress-cucumber-preprocessor";

Given(
  "crea un nuevo usuario desde el endpoint {string} usando el fixture {string} y la data {string}",
  (endpoint, fixtureFile, dataKey) => {
    cy.fixture(fixtureFile).then((data) => {
      const requestBody = data[dataKey];
      const uniqueUsername = `${requestBody.username}_${Date.now()}`;
      requestBody.username = uniqueUsername;
      cy.wrap(uniqueUsername).as("username");
      cy.request({
        method: "POST",
        url: `https://api.demoblaze.com${endpoint}`,
        body: requestBody,
        failOnStatusCode: false,
      }).as("response");
    });
  }
);

Given(
  "crea un usuario existente desde el endpoint {string} usando el fixture {string} y la data {string}",
  (endpoint, fixtureFile, dataKey) => {
    cy.fixture(fixtureFile).then((data) => {
      const requestBody = data[dataKey];
      cy.request({
        method: "POST",
        url: `https://api.demoblaze.com${endpoint}`,
        body: requestBody,
        failOnStatusCode: false,
      }).as("response");
    });
  }
);

Given(
  "loguea un usuario desde el endpoint {string} usando el fixture {string} y la data {string}",
  (endpoint, fixtureFile, dataKey) => {
    cy.fixture(fixtureFile).then((data) => {
      const requestBody = data[dataKey];
      cy.request({
        method: "POST",
        url: `https://api.demoblaze.com${endpoint}`,
        body: requestBody,
        failOnStatusCode: false,
      }).as("response");
    });
  }
);

Given(
  "loguea un usuario con un password erroneo desde el endpoint {string} usando el fixture {string} y la data {string}",
  (endpoint, fixtureFile, dataKey) => {
    cy.fixture(fixtureFile).then((data) => {
      const requestBody = data[dataKey];
      cy.request({
        method: "POST",
        url: `https://api.demoblaze.com${endpoint}`,
        body: requestBody,
        failOnStatusCode: false,
      }).as("response");
    });
  }
);

Given(
  "loguea un usuario inexistente desde el endpoint {string} usando el fixture {string} y la data {string}",
  (endpoint, fixtureFile, dataKey) => {
    cy.fixture(fixtureFile).then((data) => {
      const requestBody = data[dataKey];
      cy.request({
        method: "POST",
        url: `https://api.demoblaze.com${endpoint}`,
        body: requestBody,
        failOnStatusCode: false,
      }).as("response");
    });
  }
);

Then("el sistema debe responder con un codigo {int}", (statusCode) =>{
    cy.get("@response").then((response) =>{
        expect(response.status).to.eq(statusCode);
    });
});

Then("la respuesta debe mostrar el mensaje {string}", (mensajeEsperado) => {
  cy.get("@response").then((response) => {
    const mensajeReal =
      response.body?.errorMessage ||
      response.body?.message ||
      response.body?.msg;

    expect(mensajeReal).to.eq(mensajeEsperado);
  });
});

Then("la respuesta debe contener un token de autenticacion", () => {
  cy.get("@response").then((response) => {
    const body = response.body;
    expect(body).to.include("Auth_token");
    const token = body.split(": ")[1];
    expect(token).to.not.be.empty;
  });
});