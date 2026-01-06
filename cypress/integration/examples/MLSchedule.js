// cypress - Spec
/// <reference types="cypress" />
Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("jQuery is not defined")) {
    return false; // prevent Cypress from failing the test
  }
});

describe("MapleLeafs suite", function () {
  it("Schedule", function () {
    cy.visit("https://www.nhl.com/mapleleafs/", { failOnStatusCode: false });
    cy.contains("a", "Schedule").click();
    cy.get("h1").should("have.text", "Schedule");

    cy.get('[value="Eastern Time"]').should("be.visible");
    cy.get('[value="Eastern Time"]').click();
    cy.get('[role="listbox"] [role="option"]')
      .contains("Atlantic Time")
      .click();

    function getSchedule() {
      let schedule = {};

      let month = "";

      for (let i = 0; i < 7; i++) {
        let games = {};
        let gameDetails = {};
        if (i > 0) {
          cy.get('button[aria-label*="Next"]').should("be.visible");

          cy.get('button[aria-label*="Next"]').click();
          cy.wait(5000);
        }

        cy.get('button[aria-label*="20"]').should("be.visible");

        cy.get('button[aria-label*="20"]')
          .invoke("text")
          .then((monthText) => {
            cy.log("Month: " + monthText);
            month = monthText;
          });

        cy.get("table td").each(($el) => {
          if ($el.text().trim().length > 2) {
            let dateText = $el.text().trim().split("ADT")[0];
            let digits = dateText.match(/^\d+/)[0];
            let timeText = $el.text().trim().split("Live")[1];
            let homeAway = "";
            let opponent = "";

            cy.wrap($el)
              .find("img")
              .invoke("attr", "alt")
              .then((altText) => {
                opponent = altText.trim();
              })
              .then(() => {
                cy.wrap($el)
                  .find("img")
                  .invoke("attr", "src")
                  .then((srcText) => {
                    if (srcText.includes("dark")) {
                      homeAway = "Home";
                    }
                    if (srcText.includes("light")) {
                      homeAway = "Away";
                    }
                    gameDetails = {
                      Opponent: opponent.split(" ")[0],
                      HomeAway: homeAway,
                      Time:
                        $el.text().trim().split("ADT")[0].split("Live")[1] +
                        " ADT",
                      Result: $el.text().trim().split("ADT")[1],
                    };

                    cy.log(
                      month.split(" ")[0] +
                        " " +
                        digits +
                        ", " +
                        month.split(" ")[1] +
                        " - " +
                        homeAway +
                        " game vs " +
                        opponent.split(" ")[0]
                    );
                    if ($el.text().trim().split("ADT")[1]) {
                      cy.log("Result: " + $el.text().trim().split("ADT")[1]);
                    } else {
                      cy.log("Time: " + timeText);
                    }

                    games[digits] = gameDetails;
                  });
              });
          }
        });
        cy.then(() => {
          cy.log(JSON.stringify(games));
        });

        cy.then(() => {
          schedule[month] = games;
          cy.log(JSON.stringify(schedule));
        });
      } //end for

      cy.then(() => {
        const rows = [["Month", "Day", "Opponent", "HomeAway", "Time", "Result"]];

      Object.entries(schedule).forEach(([month, days]) => {
        Object.entries(days).forEach(([day, game]) => {
          const row = [
            month,
            day,
            game.Opponent || "",
            game.HomeAway || "",
            game.Time || "",
            game.Result || "",
          ];
          rows.push(row);
        });
      });

      const csv = rows.map((r) => r.join(",")).join("\n");

      cy.writeFile("cypress/downloads/leafsSchedule.csv", csv);

      })

      
    } //end function

    // ✅ Call it directly
    getSchedule();
  });
});
