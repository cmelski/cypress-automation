// cypress - Spec
/// <reference types="Cypress" />
Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("insertBefore' on 'Node': Invalid or unexpected token")
  ) {
    return false; // prevent Cypress from failing the test
  }
});

describe("Random Practice suite", function () {
  it("Hockey Scores", function () {
    cy.visit("https://www.thescore.com/");
    cy.get("div").contains("NHL").click();
    cy.get("div").contains("SCORES").click();
    cy.get("div").contains("OCT 5").click();
    const teams = [];
    const scores = [];
    const results = [];
    cy.get('[class*="EventCard__teamName"]')
      .each(($el) => {
        teams.push($el.text().trim());
      })
      .then(() => {
        cy.get('[class*="EventCard__scoreContainer"]')
          .each(($el) => {
            scores.push($el.text().trim());
          })
        }).then(() => {

            cy.get('[class*="EventCard__clockColumn"]')
            .each(($el) => {
            results.push($el.text().trim());
          })
        }).then(() => {
            for (let i = 0; i < teams.length; i++) {
                
                cy.log(teams[i] + "-" + scores[i] + ' ' + results[i]);
            }

          })
            
        
  });
});
