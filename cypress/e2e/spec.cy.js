describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.demoblaze.com/')
    /*cy.wait(20000)*/
    cy.get(':nth-child(4) > .card > :nth-child(1) > .card-img-top').click()
    /*cy.wait(20000)*/
    cy.get('.col-sm-12 > .btn').click()
    /*cy.wait(20000)*/
    cy.on("window:alert", (text) => {
      expect(text).to.include("Product added")
    })
    cy.get('.active > .nav-link').click()
    cy.get('#next2').click()
  })
})