# Convertidor de Monedas

Aplicacion web estatica para convertir entre tres monedas comunes elegidas por el usuario.

Incluye un catalogo inicial con monedas como:
- GTQ
- USD
- EUR
- GBP
- MXN
- COP
- ARS
- BRL
- CLP
- PEN
- CAD
- JPY

## Caracteristicas

- Tres campos sincronizados
- Formato numerico legible
- Tres selects configurables para armar combinaciones de monedas
- Conversion inmediata entre monedas comunes soportadas
- Cotizaciones reales desde una API publica

## Ejecutar el proyecto

Desde la raiz del proyecto:

```bash
npm start
```

Abrir en el navegador:

```text
http://localhost:4173
```

## Estructura

- `index.html`: interfaz principal
- `src/styles.css`: estilos
- `src/main.js`: logica de conversion

## Notas

- La app usa una API publica para cotizaciones y convierte a traves de USD como base comun.
- Si en el futuro se integra una API con clave secreta, esa integracion no debe quedar en frontend.
