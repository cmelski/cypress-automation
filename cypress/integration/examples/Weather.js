// cypress - Spec
/// <reference types="Cypress" />
Cypress.on("uncaught:exception", (err) => {
    if (
      err.message.includes("insertBefore' on 'Node': Invalid or unexpected token")
    ) {
      return false; // prevent Cypress from failing the test
    }
  });
  Cypress.on('uncaught:exception', (err) => {
    if (err.message.includes('play() request was interrupted')) {
      return false; // prevents Cypress from failing the test
    }
  });
  
  describe("Random Practice suite", function () {
    it("Weather", function () {
      cy.visit("https://www.wunderground.com/");
      cy.get('[placeholder="Search Locations"]', {force: true}).eq(1).type('Halifax')
      cy.get('.needsclick.needsfocus.city-name').each(($el) => {

       if($el.text().includes('Halifax, Nova Scotia')) {
        cy.wrap($el).click()
       }
      })
      
      cy.get('h1').should('contain', 'Halifax, Nova Scotia')
      

      cy.get('.current-temp').then(($temp) => {
        const currentTemp = $temp.find('.wu-value.wu-value-to').text()
        //invoke('text') will concatenate all text values under the .wu-label class
        cy.wrap($temp.find('.wu-label')).invoke('text').then((degrees) => {
            cy.log(currentTemp+degrees)
        })

     
        
      })

      cy.get('.current-temp').then(($temp) => {
        const currentTemp = $temp.find('.wu-value.wu-value-to').text().trim()
      
        // Wrap the found elements so Cypress can interact with them
        cy.wrap($temp.find('.wu-label'))
          .invoke('text')
          .then((degrees) => {
            cy.log(currentTemp + degrees.trim())
          })
      })

      cy.get('.feels-like').invoke('text').then((feelsLike) => {
        cy.log('Feels '+feelsLike.trim() + 'F')
      })

      cy.get('[class*="conditions-extra"] p').invoke('text').then((conditions) => {
        cy.log(conditions)
      })

      cy.get('[class*="wind"]').invoke('text').then((wind) => {
        const newWind = wind.slice(0,2)
        cy.log('Wind Direction: ' + newWind[0] + ' ' + newWind[1] + ' degrees')
      })

      cy.get('.weather-quickie').invoke('text').then((quickWeather) => {
        cy.log(quickWeather)

      })

      let days = []
      let dates = []
      let temps = []
      let weatherBriefs = []

      cy.get('.day').each(($el) => {
        days.push($el.text().trim())
      })

      cy.get('.temp').each(($el) => {
        temps.push($el.text().trim())
      })

      cy.get('.columns.small-6.medium-12 a').each(($el) => {
        weatherBriefs.push($el.text().trim())
      })

      cy.get('.date').each(($el) => {
        dates.push($el.text().trim())
      }).then(() => {
        for(let i =0; i < days.length; i++) {
            cy.log(days[i])
            cy.log(dates[i])
            cy.log(temps[i+1])
            if(i === 0) {
                cy.log(weatherBriefs[0])
                cy.log(weatherBriefs[1])
            }

            if(i === 1) {
                cy.log(weatherBriefs[2])
                cy.log(weatherBriefs[3])
            }
            if(i === 2) {
                cy.log(weatherBriefs[4])
                cy.log(weatherBriefs[5])
            }
        }

         
      })



      cy.get('.data-module.additional-conditions .small-4.columns').each(($labels, index) => {
        cy.get('.data-module.additional-conditions .small-8.columns').eq(index).then((info) => {
            cy.log($labels.text())
            cy.log(info.text())
        })

        
      })

      

     


              
          
    });
  });
  