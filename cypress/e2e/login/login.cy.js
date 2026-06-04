describe ('Login Sauce Demo', ()=>{

    beforeEach(()=>{
        cy.visit('https://www.saucedemo.com/')
    })
  
    it('Login con usuario bloqueado (locked_out_user)',()=>{
        //cy.log('test 4')
        cy.get('[data-test="username"]').type('locked_out_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain','Epic sadface: Sorry, this user has been locked out.')
    })

    it('Logout desde el menú hamburguesa',()=>{
        //cy.log('test 5')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        // Click en ícono de menú (≡) en esquina superior izquierda        
        cy.get('#react-burger-menu-btn').click()

        // Click en 'Logout'        
        cy.get('[data-test="logout-sidebar-link"]').should('be.visible').click()

        // Resultado esperado
        // Verificar que redirige a la pantalla de login (URL raíz o index)
        cy.url().should('include', '/') 

        // Verificar que los campos de login quedaron en blanco
        cy.get('[data-test="username"]').should('have.value', '')
        cy.get('[data-test="password"]').should('have.value', '')        
    })
})