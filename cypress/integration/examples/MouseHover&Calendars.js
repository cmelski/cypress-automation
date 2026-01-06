// cypress - Spec
/// <reference types="Cypress" />

describe("Mousehovers and Calendars test suite", function()

{

    it("Mousehover", function()

    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        //use jquery show method directly on the parent of the hover menu options
        //cy.get('.mouse-hover-content').invoke('show')
        //cy.contains('Top').click()
        //cy.url().should('include', 'top')

        //or cypress can click hidden popup elements so you don't have to invoke the jquery show method
        cy.contains('Top').click({force: true})
        cy.url().should('include', 'top')
       
        
       

        


        
    }

)
}

)