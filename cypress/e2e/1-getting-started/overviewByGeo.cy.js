describe ('Prueba QA IDZ', () => {

   const overviewByGeo = '.card-overviewByGeo'

  it('Verificar que se carga el componente Overview by Geo', () => {
    cy.visit('https://intel.display.zones.staging.portinos.com/')
    
cy.get(overviewByGeo, { timeout: 10000 })

//Verificar USA
cy.get (overviewByGeo).contains ('USA')

//Verificar valores 48, 901 y 949
cy.get (overviewByGeo).contains ('48')
cy.get (overviewByGeo).contains ('901')
cy.get (overviewByGeo).contains ('949')
  })
})