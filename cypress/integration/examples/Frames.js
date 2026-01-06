// cypress - Spec
/// <reference types="Cypress" />
/// <reference types="cypress-iframe" />
import 'cypress-iframe'

describe("Frames test suite", function()

{

    it("Frames", function()

    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.frameLoaded('#courses-iframe')
        cy.iframe().find('a[href = "mentorship"]').eq(0).click()
        cy.iframe().find('h1.pricing-title').should('have.length', 2).and('be.visible');
        

        


        
    }

)
}

)