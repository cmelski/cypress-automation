// cypress - Spec
/// <reference types="Cypress" />

describe("Random Practice suite", function()

{

    it("Top Countries", function()

    {
        cy.visit("https://remote.com/en-sg/resources/research/global-life-work-balance-index")
        cy.get('table tr').each(($row) => {
            
            const cells = $row.find('td')
            const rank = cells.eq(0).text()
            const country = cells.eq(1).text().split(',')
            const newCountry = country[1] + ',' + country[0]
            cy.log(rank + '-' + newCountry)

        })



        
    }

)
}

)