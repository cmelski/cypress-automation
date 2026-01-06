// cypress - Spec
/// <reference types="Cypress" />

describe("Hockey suite framework", function () {
  it("Hockey scraping Practice", function () {
    cy.visit("https://www.nhl.com/stats/");
    cy.get(".nhl-c-header__btn--hamburger").click();
    cy.contains("a", "Players").click();
    cy.get('input[type="search"]').type("Matthews");
    cy.contains("a", "Matthews").click();

    cy.get("#player-name").should("contain", "Matthews");

    cy.get("#career-stats-table tbody tr")
      .contains("th", "2024-25")
      .parent("tr")
      .within(() => {
        cy.get("td").then(($cells) => {
          const first6 = $cells.slice(0, 6); // first 6 cells
          // do something with them
          cy.wrap(first6.eq(0))
            .invoke("text")
            .then((c1) => cy.log(c1));
          cy.wrap(first6.eq(1))
            .invoke("text")
            .then((c2) => cy.log(c2));
          cy.wrap(first6.eq(2))
            .invoke("text")
            .then((c3) => cy.log(c3));
          cy.wrap(first6.eq(3))
            .invoke("text")
            .then((c4) => cy.log(c4));
          cy.wrap(first6.eq(4))
            .invoke("text")
            .then((c5) => cy.log(c5));
          cy.wrap(first6.eq(5))
            .invoke("text")
            .then((c6) => cy.log(c6));
        });
      });

      //select NHL

    cy.get("#league-select").click();
    cy.get('input[aria-activedescendant="league-select-option-0"]').click();

    //get point total for each NHL season

    const values = [];

    cy.get("#career-stats-table tbody tr")
      .each(($row) => {
        const $cells = $row.find("td");

        values.push(Number($cells.eq(3).text().trim()));
      })
      .then(() => {
        cy.log(JSON.stringify(values)); 
        // Example assertion
        expect(values).to.not.be.empty;

        //sum up the points in the array except the last value which is the total
        const total_nhl_points = values.pop()            // removes last element
        const sum_nhl_points = values.reduce((a, b) => a + b, 0)
        //assert the sum of the point totals = the total shown on the web page
        expect(total_nhl_points).to.be.equal(sum_nhl_points)
      });
  });
});
