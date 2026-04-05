# AGENTS.md

## Proposito

Aplicacion web estatica de convertidor de monedas con tres campos sincronizados:
- tres selects configurables por el usuario
- un catalogo de monedas comunes soportadas
- cotizaciones reales desde una API publica sin key

Este archivo orienta a agentes o asistentes que trabajen sobre este repositorio.

## Stack actual

- HTML
- CSS
- JavaScript vanilla
- Sin framework
- Sin bundler obligatorio

## Objetivo de mantenimiento

- Mantener el proyecto liviano, entendible y facil de abrir.
- Priorizar cambios pequenos sobre reestructuras innecesarias.
- Evitar introducir herramientas que no aporten valor real a esta app.

## Como ejecutar

Usar un servidor HTTP simple desde la raiz del proyecto:

```bash
npm start
```

Servidor esperado:
- `http://localhost:4173`

## Arquitectura actual

- `index.html`: estructura principal de la interfaz
- `src/styles.css`: estilos de la app
- `src/main.js`: logica de conversion, formato numerico, catalogo de monedas y cotizaciones reales con fallback

## Reglas importantes

- Mantener la app simple y estatica mientras no haya una necesidad real de agregar framework o bundler.
- No introducir dependencias nuevas sin una justificacion clara.
- Si se usa una API con clave secreta en el futuro, NO poner la clave en frontend.
- Para secretos reales, mover la integracion a un backend o proxy seguro.
- La version actual consulta una API publica sin key y convierte via USD como base comun.

## Guia para agentes

- Antes de proponer frameworks o tooling nuevo, justificar por que la solucion actual no alcanza.
- No reemplazar la carga estatica actual por bundling salvo necesidad concreta.
- Si se cambia la logica de conversion, preservar la sincronizacion entre los tres inputs.
- Si se agrega persistencia, preferir primero `localStorage` antes que soluciones mas complejas.
- Si una futura API requiere secretos, documentar el riesgo y mover la integracion fuera del cliente.

## Convenciones

- Preferir cambios pequenos y directos.
- Evitar sobre-ingenieria.
- Preservar la sincronizacion bidireccional entre los tres inputs.
- Mantener la interfaz clara y responsive.

## Proximos pasos sugeridos

- Persistir tasas con `localStorage` si vuelven a ser editables
- Persistir el ultimo valor ingresado
- Mostrar fecha de ultima actualizacion de cotizaciones
- Mejorar el manejo de monedas destacadas o favoritos si el catalogo crece
