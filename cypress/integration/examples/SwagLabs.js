// cypress - Spec
/// <reference types="Cypress" />

describe("Swag Lab suite framework", function () {
  //load the data using cy.fixture and it will be used for all tests in this suite
  before(function () {
    cy.fixture("swag_labs").then(function (data) {
      //this applies to the entire file
      this.data = data;
    });
  });

  it("EndToEnd Ecommerce Practice", function () {
    //login

    cy.visit("https://www.saucedemo.com/");
    cy.get("#user-name").type(this.data.username);
    cy.get("#password").type(this.data.password);
    cy.log(this.data.username);
    cy.get('input[type="submit"]').click();

    //assert Products text is shown
    cy.get(".title").should("have.text", "Products");
    //assert 6 products are available for selection
    cy.get(".inventory_item").should("have.length", 6);

    //validate the filters
    //az
    cy.get(".product_sort_container").select("az");

    cy.get(".inventory_item_name") 
      .then(($els) => {
        const names = [...$els].map((el) => el.innerText.trim());

        // Copy and sort the list for comparison
        const sorted = [...names].sort((a, b) => a.localeCompare(b));

        // Assert original list matches sorted list
        expect(names).to.deep.equal(sorted);
      });

      //za
      cy.get(".product_sort_container").select("za");
      cy.get(".inventory_item_name") 
      .then(($els) => {
        const names = [...$els].map((el) => el.innerText.trim());

        // Copy and sort the list for comparison
        const sorted = [...names].sort((a, b) => b.localeCompare(a));

        // Assert original list matches sorted list
        expect(names).to.deep.equal(sorted);
      });

      //price lowest to highest
      cy.get(".product_sort_container").select("lohi");
      const price_array = []
      cy.get('.inventory_item_price').each(($el) =>{
        price_array.push(Number($el.text().split('$')[1]))

      }).then(function(){
        cy.log(...price_array)
        const min_price = Math.min(...price_array)
        expect(min_price).to.equal(price_array[0])
        for (let i = 0; i < price_array.length; i++) {
            if(i > 0){
                expect(price_array[i]).to.be.gte(price_array[i-1])
            }
        }


      })

      //price highest to highest
      cy.get(".product_sort_container").select("hilo");
      const price_array_two = []
      cy.get('.inventory_item_price').each(($el) =>{
        price_array_two.push(Number($el.text().split('$')[1]))

      }).then(function(){
        cy.log(...price_array_two)
        const max_price = Math.max(...price_array_two)
        expect(max_price).to.equal(price_array_two[0])
        for (let i = 0; i < price_array_two.length; i++) {
            if(i > 0){
                expect(price_array_two[i]).to.be.lte(price_array_two[i-1])
            }
        }


      })
      cy.get(".inventory_item").each(($el) => {
        const product_name = $el.find('.inventory_item_name').text()
        cy.log(product_name)
        if(product_name.includes(this.data.product1) || product_name.includes(this.data.product2)){
            cy.wrap($el).find('button').click()

        }

    })

    //assert cart icon shows 2
    cy.get('.shopping_cart_badge').should('have.text', 2)

    cy.get('.shopping_cart_link').click()

    cy.get('.title').should('have.text', 'Your Cart')
    cy.get('.cart_item').should('have.length', 2)

    cy.get('#checkout').click()
    cy.get('.title').should('contain', 'Your Information')
    cy.get('#first-name').type('Chris')
    cy.get('#last-name').type('Melski')
    cy.get('#postal-code').type('45678')
    cy.get('#continue').click()

    cy.get('.title').should('contain', 'Overview')
    cy.get('.inventory_item_price').should('have.length', 2)
    let sum = 0
    cy.get('.inventory_item_price').each(($el) => {
        const price = Number($el.text().replace('$',''))
        sum = sum + price
        cy.log(sum)
    }).then(function() {
        cy.get('.summary_subtotal_label').invoke('text').then((summary_price) => 
        {
            cy.log(summary_price)
            summary_price = Number(summary_price.split(' ')[2].replace('$',''))
            expect(sum).to.be.equal(summary_price)
            cy.get('.summary_tax_label').invoke('text').then((tax) => {
                tax = Number(tax.split(' ')[1].replace('$',''))
                cy.get('.summary_total_label').invoke('text').then((total_price) => {
                    total_price = Number(total_price.split(' ')[1].replace('$',''))
                    expect(summary_price+tax).to.be.equal(total_price)
                })

            })


        })
       
    })

    cy.get('#finish').click()
    cy.get('.title').should('contain', 'Complete')
    

  });
});
