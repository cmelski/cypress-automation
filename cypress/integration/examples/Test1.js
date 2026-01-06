// cypress - Spec
/// <reference types="Cypress" />

describe("My first test suite", function()

{

    it("My first test case", function()

    {
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/")
        console.log('Hello')
        cy.log('Hello')
        cy.get('.search-keyword').type('ca')
        cy.wait(2000)
        // assert with 'should'
        cy.get('.product:visible').should('have.length',4)
        //parent-child selecting; first get parent tag and then use find (find will only search inside the parent)
        //optimze by using as command
        cy.get('.products').as('productLocator')
        cy.get('@productLocator').find('.product').should('have.length',4)
        //eq takes an index so if 4 products are found you can select one by the index starting at 0 index
        cy.get('@productLocator').find('.product').eq(2).contains('ADD TO CART').click()
        //cy.get(':nth-child(3) > .product-action > button').click()  ---> this is the cheat way from cypress UI

        //iterate trough an array and select a element with specific text

        cy.get('@productLocator').find('.product').each(($el, index, $list) => {
            
           const vegText = $el.find('h4.product-name').text()
           if(vegText.includes('Cashews'))
           {
            //click() is deprecated with find() method so you need to use the cy.wrap method
            cy.wrap($el).find('button').click()
           }
        

        
        })

        //get the page logo: need to put the page element into a variable anbd then you can call text() method
        cy.get('.brand').then(function(logoElement)
        {
            cy.log(logoElement.text())

        }
        )

        //assert logo text is correctly displayed
        
        cy.get('.brand').should('have.text', 'GREENKART')

        


        
    }

)
}

)