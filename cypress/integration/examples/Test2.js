// cypress - Spec
/// <reference types="Cypress" />

describe("My second test suite", function()

{

    it("My second test case", function()

    {
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/")
        cy.get('.search-keyword').type('ca')
        cy.wait(2000)
        cy.get('.products').as('productLocator')
        //eq takes an index so if 4 products are found you can select one by the index starting at 0 index
        cy.get('@productLocator').find('.product').eq(2).contains('ADD TO CART').click()
        //iterate trough an array and select a element with specific text
        cy.get('@productLocator').find('.product').each(($el, index, $list) => {
            
           const vegText = $el.find('h4.product-name').text()
           if(vegText.includes('Cashews'))
           {
            //click() is deprecated with find() method so you need to use the cy.wrap method
            cy.wrap($el).find('button').click()
           }
        

        
        })

    

        cy.get('a.cart-icon').click()
        cy.contains('button', 'PROCEED TO CHECKOUT').click()
        cy.contains('button', 'Place Order').click()
        cy.get('label').invoke('text').should('include', 'Choose Country')


        
    }

)
}

)