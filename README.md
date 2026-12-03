# Calc Volquetes

Calculadora web instalable (PWA) para estimar cuántos volquetes de material granular se necesitan por capa y por tramo de camino.

**App:** https://galvezramirezluisenrique836-alt.github.io/calc-volquetes/

En Chrome para Android: abre el enlace → menú ⋮ → *Instalar app* / *Agregar a pantalla principal*. Funciona sin internet.

## Tipo de vía
- **Afirmado**: capa Afirmado (nunca junto con Subbase o Base).
- **Estabilizada con cloruro**: Subbase + Base.
- **Pavimento asfáltico**: Subbase + Base.

En los tres se puede agregar la capa opcional **Mejoramiento / Relleno**.

## Fórmulas (por capa)
- Suelto: esp_suelto = espesor; esp_comp = espesor / factor
- Compactado: esp_suelto = espesor × factor; esp_comp = espesor
- Rendimiento (ml/viaje) = capacidad / (ancho × esp_suelto)
- Vol. suelto = longitud × ancho × esp_suelto
- Viajes = redondear hacia arriba(vol. suelto / capacidad)
- Sobrante = viajes × capacidad − vol. suelto

## Pruebas
`node test.js`
