// cypress - Spec
/// <reference types="Cypress" />

describe("Child Windows test suite", function()

{

    it("ChildWindow", function()

    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        //cypress handles new windows by opening them in the same tab
        //you need to get the prperty value of the href by using jquery method prop
        //then set the origin to this new url and then all code for that page must be within the origin function block as below
        cy.get('#opentab').then(function(e)
        {
            const newWindow = e.prop('href')
            cy.visit(newWindow)

            cy.origin(newWindow,() =>
            {
                cy.contains('a', 'About us').click()
                cy.get('.mt-50 h2').should('contain', 'Welcome to QAClick Academy')

            })
            
         
            
        }
        
        )
       
    
        
       
        
       

        


        
    }

)
}

)