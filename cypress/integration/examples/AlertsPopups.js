// cypress - Spec
/// <reference types="Cypress" />

describe("Alerts, Popups, Child windows, new tabs suite", function()

{

    it("Alerts and Popups, Child windows, New tabs", function()

    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")



        //alerts/popups; cypress automatically handles them
        //cypress also has the ability to listen to browser events to validate alerts and popups

        //to handle an alert popup

        cy.get('#alertbtn').click()

        cy.on('window:alert', (alertText) => {
            expect(alertText).to.equal('Hello , share this practice page and share your knowledge');
          });

        //handle a confirm popup

        cy.get('[value="Confirm"]').click()


        cy.on('window:confirm', (confirmText) => {
            expect(confirmText).to.equal('Hello , Are you sure you want to confirm?');
            return true; // simulates clicking "OK"
          });

        //cypress cannot handle new tabs directly so you use jquery to open the new page on the existing page

        cy.get('#opentab')
        .invoke('removeAttr', 'target') // make it open in the same tab
        .click();

        //once you are on the new page, you are on a new origin so you need to handle it
        
        cy.origin('https://www.qaclickacademy.com/',() =>
        {
            cy.contains('a', 'About us').click()
            cy.get('.mt-50 h2').should('contain', 'Welcome to QAClick Academy')

        })
     


          

        
    }

)
}

)