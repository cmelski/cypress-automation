// cypress - Spec
/// <reference types="Cypress" />

describe("Calendarstest suite", function()

{

    it("Calendars", function()

    {
        const month = '8';
        const year = '2028';
        const day = '15';
        const expectedList = [month,day,year]

        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/offers")
        
        cy.get('button.react-date-picker__calendar-button.react-date-picker__button').click()
        cy.get('.react-calendar__navigation__label__labelText').click()
        cy.get('.react-calendar__navigation__label__labelText').click()
        
        cy.get('.react-calendar__tile').each(($el, index, $list) => {

            if($el.text() === year){
                cy.wrap($el).click()
            }

        })

        cy.get('abbr').eq(Number(month)-1).click()
        cy.contains('abbr', day).click()

        //assertion option 1

        cy.get('.react-date-picker__inputGroup__input').each(($el,index) =>
                {
                    if(index === 0){
                        const monthText = $el.prop('value')
                        expect(monthText).to.equal(month)
                    }

                    if(index === 1){
                        const dayText = $el.prop('value')
                        expect(dayText).to.equal(day)
                    }

                    if(index === 2){
                        const yearText = $el.prop('value')
                        expect(yearText).to.equal(year)
                    }

                })

        //assertion option 2

        cy.get('.react-date-picker__inputGroup__input').each(($el,index) =>
        {
            //to get the 'value' attribute, use invoke('val')
            cy.wrap($el).invoke('val').should('eq', expectedList[index])
        })



    }

)
}

)