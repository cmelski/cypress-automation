// cypress - Spec
/// <reference types="Cypress" />

describe("Practice test suite", function () {
  it("Weather test", function () {
    cy.visit("https://www.weather.gov.sg/home/");
    cy.get(".nav-item.donotresize").contains("a", "Weather").click();
    cy.get(".dropdown-item.donotresize").contains("a", "4-Day Outlook").click();
    cy.url().should("include", "4dayoutlook");

    let dict = {};

    cy.get(".table tr").each(($row, index) => {
        if (index === 0) return; // skip header row

        cy.wrap($row).find("td").then(($cells) => {
            const key = $cells.eq(0).text().trim();

            // Get remaining cells as values array
            const values = [];
            for (let i = 1; i < $cells.length; i++) {
                if(i === 1) {
                    const cleaned = $cells.eq(i).text().trim().replace(/\s+/g, '/');
                    values.push(cleaned);
                }
                else {
                    values.push($cells.eq(i).text().trim());

                }
                
              
            }

            // Store in dictionary
            dict[key] = values;
          });
      })
      .then(() => {
        cy.log(JSON.stringify(dict));

        // Example: assert using Cypress commands
        cy.then(() => {
            expect(Object.keys(dict).length).to.eq(4);  // assert size
          });
      });
  });
});
