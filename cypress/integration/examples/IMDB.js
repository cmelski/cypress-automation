// cypress - Spec
/// <reference types="Cypress" />

describe("IMDB suite framework", function () {
  it("Movie scraping Practice", function () {
    cy.visit("https://www.imdb.com/");
    cy.get("#suggestion-search").type("Ex");
    cy.contains("a", "Ex Machina").click();

    cy.get('h1').should('contain', 'Machina')

    cy.get(".ipc-chip.ipc-chip--on-baseAlt").each(($el) => {
      cy.log($el.text());
    });

    cy.contains("li", "Director")
      .find("a")
      .then(($director) => {
        cy.log("Director: " + $director.text());
      });

    cy.contains("li", "Writer")
      .find("a")
      .then(($writer) => {
        cy.log("Writer: " + $writer.text());
      });

    cy.contains("li", "Stars")
      .find("a")
      .then(($stars) => {
        // slice out first and last
        const newStars = $stars.slice(1, -1);

        let logString = 'Starring: '
        // wrap jQuery collection back into Cypress
        cy.wrap(newStars).each(($el) => {
            logString += $el.text() + ','
          
      
        }).then(() => {
            logString = logString.slice(0,-1)
            cy.log(logString);
      })
      
       
      });

      cy.get('[data-testid="hero-rating-bar__aggregate-rating__score"]').then(($el) => {
        
        const rating = $el[0].innerText
        cy.log('Rating: ' + rating)

      })

      cy.get('[data-testid="title-cast-item__actor"]').each(($actor, index) => {
        cy.log($actor.text())
        cy.get('[data-testid="cast-item-characters-link"]').then(($characters) => {
            cy.log($characters[index].innerText)
            
        })


      })

      let similarMovies = 'Similar Movies: '
      cy.get('[data-testid="title"]').each(($relatedMovies) => {
        similarMovies += $relatedMovies.text() + ', '

      }).then(() => {
        cy.log(similarMovies)
      })

      cy.contains('li', 'Runtime').find('li').then(($runtime) => {
        cy.log('Runtime: ' + $runtime.text())
      })
  });
});
