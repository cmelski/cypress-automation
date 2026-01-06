// cypress - Spec
/// <reference types="Cypress" />
Cypress.on("uncaught:exception", (err) => {
    if (
      err.message.includes("jQuery is not defined")
    ) {
      return false; // prevent Cypress from failing the test
    }
  });

describe("Form Controls suite", function()

{

    it("Form controls selectors", function()

    {
        cy.visit("https://www.nexus.edu.sg/")
        cy.contains('button', 'Menu').click()
        cy.contains('button', 'Life at Nexus').click()
        cy.contains('a', 'Swimming').click()
        cy.get('h1').should('contain', 'Swimming')


        
    }

)
}

)