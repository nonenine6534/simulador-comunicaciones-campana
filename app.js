// Simulador de comunicaciones de campaña: enlaces de radio de un ejercicio.
// Estima pérdida de paquetes y calidad de cada enlace según distancia y
// obstáculos, y señala los enlaces críticos que conviene reforzar con repetidor.
"use strict";

function evaluarEnlace(enlace) {
  const { distanciaKm, obstaculos = 0, potenciaDbm = 30 } = enlace;
  if (distanciaKm <= 0) throw new Error("distanciaKm debe ser positiva");
  // Pérdida estimada: crece con la distancia y los obstáculos, baja con la potencia.
  let perdida = distanciaKm * 1.8 + obstaculos * 6 - (potenciaDbm - 20) * 0.7;
  perdida = Math.max(0, Math.min(100, perdida));
  const calidad = perdida < 5 ? "excelente" : perdida < 15 ? "buena"
    : perdida < 35 ? "regular" : "crítica";
  return { ...enlace, perdidaPaquetes: Number(perdida.toFixed(1)), calidad,
           necesitaRepetidor: calidad === "crítica" || calidad === "regular" };
}

function resumenRed(enlaces) {
  const evaluados = enlaces.map(evaluarEnlace);
  const media = evaluados.reduce((s, e) => s + e.perdidaPaquetes, 0) / evaluados.length;
  return {
    total: evaluados.length,
    perdidaMedia: Number(media.toFixed(1)),
    criticos: evaluados.filter(e => e.calidad === "crítica").map(e => `${e.origen}->${e.destino}`),
    conRepetidor: evaluados.filter(e => e.necesitaRepetidor).length,
    evaluados,
  };
}

const enlacesDemo = [
  { origen: "Puesto A", destino: "Base", distanciaKm: 3, obstaculos: 0, potenciaDbm: 30 },
  { origen: "Puesto B", destino: "Base", distanciaKm: 9, obstaculos: 1, potenciaDbm: 30 },
  { origen: "Puesto C", destino: "Base", distanciaKm: 16, obstaculos: 2, potenciaDbm: 27 },
  { origen: "Puesto D", destino: "Puesto B", distanciaKm: 5, obstaculos: 0, potenciaDbm: 33 },
];

if (require.main === module) {
  const r = resumenRed(enlacesDemo);
  for (const e of r.evaluados)
    console.log(`${e.origen} -> ${e.destino}: ${e.distanciaKm} km, pérdida ${e.perdidaPaquetes}% (${e.calidad})${e.necesitaRepetidor ? " [repetidor]" : ""}`);
  console.log(`Pérdida media: ${r.perdidaMedia}% | críticos: ${r.criticos.join(", ") || "ninguno"} | necesitan repetidor: ${r.conRepetidor}`);
}
module.exports = { evaluarEnlace, resumenRed, enlacesDemo };
