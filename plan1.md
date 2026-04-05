# Plan para 3 monedas configurables

## Objetivo

Permitir que el usuario elija una combinacion de 3 monedas comunes y convierta entre ellas segun sus necesidades.

## Alcance

- Tres selects configurables, uno por cada campo.
- Tres inputs sincronizados.
- Conversion interna usando una moneda base.
- Cotizaciones reales desde una API publica sin key, con fallback interno.

## Monedas comunes iniciales

- GTQ - Quetzal guatemalteco
- USD - Dolar estadounidense
- EUR - Euro
- GBP - Libra esterlina
- MXN - Peso mexicano
- COP - Peso colombiano
- ARS - Peso argentino
- BRL - Real brasileño
- CLP - Peso chileno
- PEN - Sol peruano
- CAD - Dolar canadiense
- JPY - Yen japones

## Estrategia

1. Mostrar 3 slots: moneda local, moneda universal y tercera moneda.
2. Permitir que cada slot tenga su propio select.
3. Evitar monedas repetidas entre slots.
4. Convertir siempre a traves de una base comun interna, idealmente USD.
5. Recalcular los otros dos campos cuando cambia un input o un select.

## Fases

### Fase 1: UI y catalogo

- Reemplazar las etiquetas fijas por selects de monedas.
- Cargar un catalogo de monedas comunes.
- Mantener tres campos claros y responsive.

### Fase 2: Motor de conversion

- Definir tasas fijas contra USD en el codigo.
- Calcular conversiones entre cualquier par de monedas soportadas.
- Mantener la sincronizacion bidireccional de los inputs.

### Fase 3: Reglas de uso

- Bloquear combinaciones repetidas.
- Asegurar defaults utiles al cargar la app.
- Mejorar textos y accesibilidad.

### Fase 4: Opcionales futuros

- Persistencia con `localStorage`.
- Panel de tasas editables.
- Mejoras de favoritos o monedas destacadas.

## Criterios de aceptacion

- El usuario puede elegir 3 monedas distintas.
- Los 3 inputs siguen sincronizados con la moneda seleccionada en cada slot.
- La app funciona sin API externa.
- La interfaz sigue siendo simple y responsive.

## Alternativa tecnica

- Base comun USD: mas simple y escalable.
- Tasas directas por par: mas compleja y poco mantenible.
