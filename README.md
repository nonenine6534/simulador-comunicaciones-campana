# Simulador de comunicaciones de campaña

## Problema que resuelve
En un ejercicio con puestos alejados, no todos los enlaces de radio llegan igual: la distancia, los obstáculos y la potencia del equipo deciden si el enlace es usable o se pierden paquetes. Este simulador estima esa pérdida por enlace y señala cuáles necesitan un repetidor antes de salir al terreno.

## Qué hace
- `evaluarEnlace(enlace)`: pérdida de paquetes estimada (%) a partir de distancia (km), obstáculos y potencia (dBm); clasifica la calidad en excelente / buena / regular / crítica y marca si conviene repetidor.
- `resumenRed(enlaces)`: pérdida media de la red, lista de enlaces críticos y cuántos necesitan repetidor.
- Es un modelo educativo simplificado, no una calculadora de propagación real.

## Cómo ejecutarlo
```bash
node app.js    # demo con 4 enlaces hacia la base
node test.js   # 4 pruebas
```
Sin dependencias: solo Node.js.

## Ejemplo de salida
```
Puesto A -> Base: 3 km, pérdida 0% (excelente)
Puesto B -> Base: 9 km, pérdida 15.2% (regular) [repetidor]
Puesto C -> Base: 16 km, pérdida 35.9% (crítica) [repetidor]
Puesto D -> Puesto B: 5 km, pérdida 0% (excelente)
Pérdida media: 12.8% | críticos: Puesto C->Base | necesitan repetidor: 2
```

## Nota

Proyecto educativo de simulación/gestión de Carlos Destrades (nonenine6534), parte de su serie de repositorios de práctica. Sin instrucciones de armas ni datos reales sensibles; los datos de ejemplo son inventados.
