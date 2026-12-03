// Pruebas obligatorias: node test.js
const C = require('./calc.js');
const assert = require('assert');
const f2 = C.f2;

const tramos = [
  { nombre: 'Tramo 01', longitud: 340.89 },
  { nombre: 'Tramo 02', longitud: 387.31 },
  { nombre: 'Tramo 03', longitud: 116.24 },
];
const capa = (tipo) => ({ nombre: 'X', activa: true, espesor: 0.20, tipoEspesor: tipo, factor: 1.15, ancho: '' });

function check(label, got, exp) {
  assert.strictEqual(String(got), String(exp), `${label}: obtenido ${got}, esperado ${exp}`);
  console.log(`  ok  ${label} = ${got}`);
}

console.log('PRUEBA 1 (0.20 suelto, 25 m3)');
let r = C.calcularCapa(capa('suelto'), tramos, 4, 25);
check('rendimiento', f2(r.rendimiento), '31.25');
check('T01 vol', f2(r.filas[0].volSuelto), '272.71'); check('T01 viajes', r.filas[0].viajes, 11);
check('T02 vol', f2(r.filas[1].volSuelto), '309.85'); check('T02 viajes', r.filas[1].viajes, 13);
check('T03 vol', f2(r.filas[2].volSuelto), '92.99');  check('T03 viajes', r.filas[2].viajes, 4);
check('total vol', f2(r.total.volSuelto), '675.55');
check('viajes por tramo', r.total.viajes, 28);
check('un solo frente', r.total.viajesUnFrente, 28);

console.log('PRUEBA 2 (0.20 compactado, 25 m3)');
r = C.calcularCapa(capa('compactado'), tramos, 4, 25);
check('esp suelto', f2(r.espSuelto), '0.23');
check('rendimiento', f2(r.rendimiento), '27.17');
check('T01 vol', f2(r.filas[0].volSuelto), '313.62'); check('T01 viajes', r.filas[0].viajes, 13);
check('T02 vol', f2(r.filas[1].volSuelto), '356.33'); check('T02 viajes', r.filas[1].viajes, 15);
check('T03 vol', f2(r.filas[2].volSuelto), '106.94'); check('T03 viajes', r.filas[2].viajes, 5);
check('total vol suelto', f2(r.total.volSuelto), '776.88');
check('total vol comp', f2(r.total.volComp), '675.55');
check('viajes por tramo', r.total.viajes, 33);
check('un solo frente', r.total.viajesUnFrente, 32);

console.log('PRUEBA 3 (0.20 suelto, 15 m3)');
r = C.calcularCapa(capa('suelto'), tramos, 4, 15);
check('rendimiento', f2(r.rendimiento), '18.75');
check('T01 viajes', r.filas[0].viajes, 19);
check('T02 viajes', r.filas[1].viajes, 21);
check('T03 viajes', r.filas[2].viajes, 7);
check('viajes por tramo', r.total.viajes, 47);
check('un solo frente', r.total.viajesUnFrente, 46);

console.log('PRUEBA 4 (Subbase suelto + Base compactado, 25 m3)');
const t = C.calcularTodo({
  ancho: 4, capacidad: 25, tramos,
  capas: [Object.assign(capa('suelto'), { nombre: 'Subbase' }), Object.assign(capa('compactado'), { nombre: 'Base' })],
});
check('Subbase por tramo', t.capas[0].res.total.viajes, 28);
check('Base por tramo', t.capas[1].res.total.viajes, 33);
check('total general por tramo', t.totalPorTramo, 61);

console.log('\nTODAS LAS PRUEBAS OK');
