// cypress - Spec
/// <reference types="Cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
    if (err.message.includes('TrustLogo is not defined')) {
      return false; // prevents Cypress from failing the test
    }
  });

describe("Movies Test Suite", function()

{

    it("Shaw Lido Movies", function()

    {
        //cy.visit("https://shaw.sg/theatre/location/3", { failOnStatusCode: false });

        cy.visit("https://shaw.sg/theatre/location/3")

      

  
        cy.wait(5000)
        cy.get('#moviesDiv').as('movies')
        //iterate trough an array and select a element with specific text
        cy.get('@movies').find('div.movies_item-movie.row.block-list-showtimes').each(($el, index, $list) => {
            
           const movieTitle = $el.find('div.title').text()
           const movieDuration = $el.find('span.duration').text()
           //get the partial string of the class attribute for movie rating
           const movieRating = $el.find('[class^="sprite-legends"]')
           const classValue = movieRating.attr('class')
           //find the index of the first space in the class name
           const endIndex = classValue.indexOf(' ')
           //extract the movie rating which starts at index 22 and ends at the first space; convert to uppercase
           const extractedRating = classValue.substring(22, endIndex).toUpperCase()

           cy.log(movieTitle)
           cy.log(movieDuration)
           cy.log(extractedRating)

           //find the showtimes blocks; when inside a parent iteration, you need to use the cy.wrap(parent) function to create a new iteration

           cy.wrap($el).find('div.showtimes-block').each(($mt, index, $list) => {
            
            const movieTime = $mt.find('a.cell.cell-note').text()
            cy.log(movieTime)

           })

           


        })

       

    
    }

)
}

)