// cypress - Spec
/// <reference types="Cypress" />

describe("Web tables suite", function()

{

    it("Web Tables", function()

    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

        cy.get('.table-display tr td:nth-child(2)').each(($el, index, $list) => {
            
            const courseTitle = $el.text()
            if(courseTitle.includes("Python"))
            {
                cy.get('.table-display tr td:nth-child(2)').eq(index).next().then(function(price)
                {
                    const priceText = price.text()
                    expect(priceText).to.equal('25')

                })
            }
         
 
         
         })


     


          

        
    }

    

)

    it("Web Tables Part 2", function()

    {
    cy.visit("https://en.wikipedia.org/wiki/List_of_population_centres_in_Nova_Scotia")

    cy.get('.wikitable.sortable.jquery-tablesorter tr td:nth-child(2)').each(($el, index, $list) => {
        
        const city = $el.text()
        if(city.includes("Cape Breton"))
        {
            cy.get('.wikitable.sortable.jquery-tablesorter tr td:nth-child(2)').eq(index).next().next().then(function(population)
            {
                const populationText = population.text().trim()
                expect(populationText).to.equal('30,960')

            })
        }
     

     
     })


 


      

    
}



)

    
}

)