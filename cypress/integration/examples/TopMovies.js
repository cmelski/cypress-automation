// cypress - Spec
/// <reference types="Cypress" />
Cypress.on('uncaught:exception', (err) => {
    if (err.message.includes('bk_addPageCtx is not defined')) {
      return false // prevent Cypress from failing the test
    }
  })

describe("Rotten Tomatoes suite framework", function () {
    it("Movie scraping Practice", function () {
      cy.visit("https://editorial.rottentomatoes.com/guide/best-movies-of-all-time/");
      cy.log('Top 300 Movies:')       

      let movieString = ''          

      cy.get('.aligncenter tr').each(($movies) => {
        const movieInfo = $movies.find('td')
        for(let i = 0; i < movieInfo.length; i++) {
            if(i===0) {
                movieString += '#' + movieInfo[i].innerText.replace('.', ' - ')


            }
            
            if(i===1) {
                movieString += movieInfo[i].innerText.split('%')[0] + '% - ' + movieInfo[i].innerText.split('%')[1]
                cy.log(movieString)
                movieString = ''

            }
            
        }
      })
      
    });
  });
  