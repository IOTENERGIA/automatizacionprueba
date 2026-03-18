// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('addProductToCart', (productName) => {
    cy.contains('.card-title a', productName).click();
    cy.contains('.name', productName).should('be.visible');

    cy.contains('a', 'Add to cart').click();

    cy.once('window:alert', (text) =>{
        expect(text).to.include('Product added');
    });

    cy.contains('a', 'Home').click();
});

Cypress.Commands.add('fillPurchaseForm', (data) => {
    /*cy.get('#name')
      .should('be.visible')
      .clear()
      .type(data.name, { delay: 50 });*/
    cy.get('#name').clear().type(data.name);
    cy.get('#country').clear().type(data.country);
    cy.get('#city').clear().type(data.city);
    cy.get('#card').clear().type(data.card);
    cy.get('#month').clear().type(data.month);
    cy.get('#year').clear().type(data.year);
});