const assert = require("assert");
const { evaluarEnlace, resumenRed } = require("./app.js");

// Enlace corto y despejado: pérdida baja.
assert.strictEqual(evaluarEnlace({origen:"A",destino:"B",distanciaKm:2,potenciaDbm:30}).calidad, "excelente");
// Enlace largo con obstáculos: crítico y pide repetidor.
const lejos = evaluarEnlace({origen:"A",destino:"B",distanciaKm:18,obstaculos:2,potenciaDbm:25});
assert.strictEqual(lejos.calidad, "crítica");
assert.strictEqual(lejos.necesitaRepetidor, true);
// Más potencia, menos pérdida a igual distancia.
const debil = evaluarEnlace({origen:"A",destino:"B",distanciaKm:8,potenciaDbm:20});
const fuerte = evaluarEnlace({origen:"A",destino:"B",distanciaKm:8,potenciaDbm:35});
assert.ok(fuerte.perdidaPaquetes < debil.perdidaPaquetes);
// Resumen cuenta críticos.
const r = resumenRed([{origen:"A",destino:"B",distanciaKm:2,potenciaDbm:30},
                      {origen:"C",destino:"B",distanciaKm:20,obstaculos:3,potenciaDbm:20}]);
assert.strictEqual(r.criticos.length, 1);
console.log("4 pruebas OK");
