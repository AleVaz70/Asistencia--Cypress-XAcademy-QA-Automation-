describe('Checkout - Sauce Demo', () => {

    beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include','/inventory.html')
    })

    it('Completar checkout con datos válidos', () => {
        // Agregar 1 producto (la mochila)
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        // Ir al carrito → Click en 'Checkout'
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click() // Botón 'Checkout' dentro del carrito
        
        // Verificación opcional para asegurar que llegamos al primer paso del checkout
        cy.url().should('include', '/checkout-step-one.html')

        // Completar: First Name: Juan, Last Name: Pérez, Zip: 5000
        cy.get('[data-test="firstName"]').type('Juan')
        cy.get('[data-test="lastName"]').type('Pérez')
        cy.get('[data-test="postalCode"]').type('5000')

        // Click 'Continue' → Click 'Finish'
        cy.get('[data-test="continue"]').click()
        
        // Verificación opcional del paso dos antes de finalizar
        cy.url().should('include', '/checkout-step-two.html')
        cy.get('[data-test="finish"]').click()

        // Resultado esperado
        // Se muestra pantalla de confirmación (URL de checkout completo)
        cy.url().should('include', '/checkout-complete.html')

        // Mensaje de agradecimiento visible 'Thank you for your order!'
        cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
    })

    it('Intentar checkout sin completar campos obligatorios', () => {
        // Agregar 1 producto → Ir al carrito → Checkout
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()

        // Dejar todos los campos vacíos 

        // Click en 'Continue'
        cy.get('[data-test="continue"]').click()

        // Resultado esperado
        
        // Se muestra mensaje de error: 'Error: First Name is required'        
        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', 'Error: First Name is required')

        // Validación extra: Comprobar que NO avanzó de página (seguimos en el paso uno)
        cy.url().should('include', '/checkout-step-one.html')
    })
})
