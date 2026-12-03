/* Calc Volquetes - lógica de cálculo (sin dependencias del DOM) */
(function (root) {
  'use strict';

  var EPS = 1e-9;

  // Redondea hacia arriba tolerando errores de coma flotante (ej. 4.0000000001 -> 4)
  function ceilSafe(x) {
    return Math.ceil(x - EPS);
  }

  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : NaN;
    var s = String(v == null ? '' : v).trim().replace(',', '.');
    if (s === '') return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  // Espesores de una capa según el tipo de espesor ingresado
  function espesores(capa) {
    var e = num(capa.espesor);
    var f = num(capa.factor);
    if (capa.tipoEspesor === 'compactado') {
      return { suelto: e * f, comp: e };
    }
    return { suelto: e, comp: e / f };
  }

  function anchoCapa(capa, anchoGeneral) {
    var a = num(capa.ancho);
    return (capa.ancho === '' || capa.ancho == null || !(a > 0)) ? num(anchoGeneral) : a;
  }

  /**
   * Calcula una capa sobre todos los tramos.
   * @returns {object|null} null si los datos no son válidos
   */
  function calcularCapa(capa, tramos, anchoGeneral, capacidad) {
    var cap = num(capacidad);
    var ancho = anchoCapa(capa, anchoGeneral);
    var esp = espesores(capa);
    if (!(cap > 0) || !(ancho > 0) || !(esp.suelto > 0) || !(esp.comp > 0) ||
        !isFinite(esp.suelto) || !isFinite(esp.comp)) return null;

    var rendimiento = cap / (ancho * esp.suelto);
    var filas = [];
    var tot = { longitud: 0, area: 0, volSuelto: 0, volComp: 0, viajes: 0, sobrante: 0 };

    tramos.forEach(function (t) {
      var L = num(t.longitud);
      if (!(L > 0)) L = 0;
      var area = L * ancho;
      var volSuelto = area * esp.suelto;
      var volComp = area * esp.comp;
      var viajes = volSuelto > 0 ? ceilSafe(volSuelto / cap) : 0;
      var sobrante = viajes * cap - volSuelto;
      if (Math.abs(sobrante) < EPS) sobrante = 0;
      var margenJusto = volSuelto > 0 && sobrante < 0.03 * volSuelto;
      filas.push({
        nombre: t.nombre, longitud: L, area: area, volSuelto: volSuelto,
        volComp: volComp, viajes: viajes, sobrante: sobrante, margenJusto: margenJusto
      });
      tot.longitud += L; tot.area += area; tot.volSuelto += volSuelto;
      tot.volComp += volComp; tot.viajes += viajes; tot.sobrante += sobrante;
    });

    tot.viajesUnFrente = tot.volSuelto > 0 ? ceilSafe(tot.volSuelto / cap) : 0;

    return {
      ancho: ancho, espSuelto: esp.suelto, espComp: esp.comp,
      rendimiento: rendimiento, filas: filas, total: tot
    };
  }

  function calcularTodo(estado) {
    var capas = [];
    var totalPorTramo = 0, totalUnFrente = 0;
    estado.capas.forEach(function (c) {
      if (!c.activa) return;
      var r = calcularCapa(c, estado.tramos, estado.ancho, estado.capacidad);
      capas.push({ capa: c, res: r });
      if (r) { totalPorTramo += r.total.viajes; totalUnFrente += r.total.viajesUnFrente; }
    });
    return { capas: capas, totalPorTramo: totalPorTramo, totalUnFrente: totalUnFrente };
  }

  function f2(n) {
    return (Math.round((n + (n >= 0 ? EPS : -EPS)) * 100) / 100).toFixed(2);
  }

  var api = {
    espesores: espesores, calcularCapa: calcularCapa, calcularTodo: calcularTodo,
    ceilSafe: ceilSafe, f2: f2, num: num
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CalcVolquetes = api;
})(this);
