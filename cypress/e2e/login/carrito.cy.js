describe('Carrito - Sauce Demo', () => {

    beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include','/inventory.html')
    })

    it('Agregar producto al carrito y verificar badge', () => {
        // Click en 'Add to cart' de la mochila
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        // Validar que el botón cambia a 'Remove'
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('have.text', 'Remove')

        // Verificar que el badge del carrito muestra '1'
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    })

    it('Agregar 3 productos distintos y verificar contador del carrito', () => {
        // Agregar 3 productos distintos (Backpack, Bike Light, Onesie)
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').click()

        // Resultado esperado
        
        // Validar que todos los botones correspondientes cambian a 'Remove'
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('have.text', 'Remove')
        cy.get('[data-test="remove-sauce-labs-bike-light"]').should('have.text', 'Remove')
        cy.get('[data-test="remove-sauce-labs-onesie"]').should('have.text', 'Remove')

        // Verificar el badge del carrito (Debe mostrar el número '3')
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '3')
    })

    it('Eliminar un producto desde la página del carrito', () => {
        
        // Agregar 2 productos al carrito (Mochila y Luces de bici)
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

        // Ir al carrito (click en ícono)
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.url().should('include', '/cart.html') 

        // Click en 'Remove' del primer producto (la mochila)
        cy.get('[data-test="remove-sauce-labs-backpack"]').click()

        // Resultado esperado        
        // El producto se elimina de la lista del carrito 
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('not.exist')

        // El badge del carrito pasa a mostrar '1'
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    })

    //Estos módulos son de un Trabajo Práctico que hice en un curso de testing manual.
    //Después de 3 años, lo estoy automatizando.

    it('Continuar comprando desde el carrito de compras', () => {
        //Hacer click en botón añadir al carrito del producto Sauce Labs Backpack
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        //Hacer click en el ícono del carrito de compras para verificarlo
        cy.get('[data-test="shopping-cart-link"]').click()
        
        // Aseguramos que estamos en la página del carrito
        cy.url().should('include', '/cart.html')
        // Validamos que el producto realmente esté en el carrito
        cy.get('.inventory_item_name').should('have.text', 'Sauce Labs Backpack')

        //Hacer click en boton "Continue Shopping"
        cy.get('[data-test="continue-shopping"]').click()

        // Resultado esperado
        // Volver a la página inicial de productos
        cy.url().should('include', '/inventory.html')
        cy.get('.title').should('have.text', 'Products')
    })

    it('Regresar al carrito desde la pantalla de checkout', () => {
        // Añadir producto e ir al carrito 
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()

        // Hacer click en boton "Checkout"
        cy.get('[data-test="checkout"]').click()
        cy.url().should('include', '/checkout-step-one.html') 

        // Click en boton "Cancel"
        cy.get('[data-test="cancel"]').click()

        // Resultado esperado
        // La página regresó al carrito de compras
        cy.url().should('include', '/cart.html')
        cy.get('.title').should('have.text', 'Your Cart')
    })
})