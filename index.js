const Cone = require('./models/Cone')

const cone = new Cone(2,2)
const geratriz = cone.geratriz
console.log(`geratriz = ${geratriz}`)
const areaBase = cone.calcularAreaBase()
const areaLateral = cone.calcularAreaLateral()
console.log(`Area da base = ${areaBase.toFixed(3)}`)
console.log(`Area da lateral = ${areaLateral.toFixed(3)}`)
const geratriz2 = cone.geratriz
console.log(`geratriz = ${geratriz2}`)


