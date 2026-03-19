describe('Flujo de compra en pagina demo', () => {
  beforeEach(() => {
    cy.visit('https://www.demoblaze.com/');
    cy.get('#nava').should('be.visible');
  });

  it('agregar productos y finalizar compra', () => {
    cy.fixture('purchaseData').then((data) =>{
      cy.addProductToCart('Samsung galaxy s7');
      cy.addProductToCart('Nexus 6');

      cy.get('#cartur').click();
      cy.url().should('include', 'cart.html');
      cy.contains('h2', 'Products').should('be.visible');

      cy.get('#tbodyid').should('contain', 'Samsung galaxy s7');
      cy.get('#tbodyid').should('contain', 'Nexus 6');

      cy.contains('button', 'Place Order').click();
      cy.get('#orderModalLabel').should('be.visible');

      cy.fillPurchaseForm(data);

      cy.contains('#orderModal .btn-primary', 'Purchase').click();
      cy.contains('.sweet-alert h2', 'Thank you for your purchase!')
        .should('be.visible');
    });
  });
});