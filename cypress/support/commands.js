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

Cypress.Commands.add('selectCountry', () => {
    // 1️⃣ Type into the input to trigger the dropdown
    cy.get('#country')
    .clear()                        // optional: clear existing value
    .type('Ind');                   // partial text to trigger suggestions

    // 2️⃣ Wait for the suggestions to appear
    //cy.get('.suggestions li', { timeout: 10000 })   // increase timeout if needed; default timeout is 4 seconds
    //.should('be.visible');
    //or you can do:
    //Cypress.config('defaultCommandTimeout', 10000)
      cy.get('.suggestions li')  
    .should('be.visible');

    // 3️⃣ Click the desired option
    cy.get('.suggestions li')
    .contains('India')
    .click(); 

})