// cypress - Spec
/// <reference types="Cypress" />

describe("Form Controls suite", function()

{

    it("Form controls selectors", function()

    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

        //checkboxes

        cy.get('#checkBoxOption1').check().should('be.checked').and('have.value', 'option1')
        cy.get('#checkBoxOption1').uncheck().should('not.be.checked')
        
        //check all checkboxes
        //cy.get('#checkbox-example').find('input').each(($el, index, $list) => {

          //  cy.wrap($el).check().should('be.checked')

        //})

        //or do this 1 liner

        cy.get('input[type="checkbox"]').check(['option1','option3'])

        //dropdowns

        //static dropdown; for select you can use the attribute value or the text; for should you have to use att value

        cy.get('#dropdown-class-example').select('Option2').should('have.value', 'option2')

        //dynamic dropdowns
        cy.get('#autocomplete')   // type into the field
        .clear()
        .type('ind');

        //use a space between parent and child locators
        cy.get('.ui-menu-item div').each(($el, index, $list) => {

            if($list.length > 3) {
                
                cy.log('too many results')
                return false
                
               }
               
            if($el.text() === 'India') {
                
                cy.wrap($el).click()
                
            }

        

        })

        cy.get('#autocomplete').should('have.value', 'India')

        // visible/invisible controls

        cy.get('#displayed-text').should('be.visible')
        cy.get('#hide-textbox').click()
        cy.get('#displayed-text').should('not.be.visible')
        cy.get('#show-textbox').click()

        //radio buttons

        cy.get('input[type="radio"]').check('radio2').should('be.checked')


        //alerts/popuos

        cy.get('#alertbtn').click()


        
    }

)
}

)