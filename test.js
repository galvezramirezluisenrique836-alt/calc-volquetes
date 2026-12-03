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

// ---------------- CLORURO ----------------
const f2m = C.f2m;
const cl = (dosis, t) => C.calcularCloruro(tramos, 4, dosis, t * 1000);
const kgs = (r) => r.filas.map((f) => f2m(f.kg)).join(' | ');
const cis = (r) => r.filas.map((f) => f.cisternas).join(',');

console.log('PRUEBA A (Vanguard Pisco, cisterna 30 t)');
let b = cl(7, 30), s = cl(3, 30);
check('batido kg/ml', f2m(b.kgMl), '28.00');
check('batido rinde', f2m(b.rinde), '1,071.43');
check('batido kg', kgs(b), '9,544.92 | 10,844.68 | 3,254.72');
check('batido total kg', f2m(b.total.kg), '23,644.32');
check('batido total t', f2m(b.total.kg / 1000), '23.64');
check('batido cisternas', cis(b), '1,1,1');
check('batido por tramo', b.total.cisternas, 3);
check('batido un solo frente', b.total.cisternasUnFrente, 1);
check('sello kg/ml', f2m(s.kgMl), '12.00');
check('sello rinde', f2m(s.rinde), '2,500.00');
check('sello kg', kgs(s), '4,090.68 | 4,647.72 | 1,394.88');
check('sello total kg', f2m(s.total.kg), '10,133.28');
check('sello cisternas', cis(s), '1,1,1');
check('sello por tramo', s.total.cisternas, 3);
check('sello un solo frente', s.total.cisternasUnFrente, 1);
check('sobrante batido T01', f2m(b.filas[0].sobrante), '20,455.08');

console.log('PRUEBA B (Vanguard Ica, cisterna 30 t)');
b = cl(4, 30); s = cl(2, 30);
check('batido kg/ml', f2m(b.kgMl), '16.00');
check('batido rinde', f2m(b.rinde), '1,875.00');
check('batido kg', kgs(b), '5,454.24 | 6,196.96 | 1,859.84');
check('batido total kg', f2m(b.total.kg), '13,511.04');
check('sello kg/ml', f2m(s.kgMl), '8.00');
check('sello rinde', f2m(s.rinde), '3,750.00');
check('sello kg', kgs(s), '2,727.12 | 3,098.48 | 929.92');
check('sello total kg', f2m(s.total.kg), '6,755.52');

console.log('PRUEBA C (Vanguard Pisco, cisterna 10 t)');
b = cl(7, 10);
check('batido rinde', f2m(b.rinde), '357.14');
check('batido cisternas', cis(b), '1,2,1');
check('batido por tramo', b.total.cisternas, 4);
check('batido un solo frente', b.total.cisternasUnFrente, 3);

console.log('\nTODAS LAS PRUEBAS OK');
