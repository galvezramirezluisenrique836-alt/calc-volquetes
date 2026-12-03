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

## Pestaña Cloruro
Usa los mismos tramos y el ancho general. Dosis en kg de sal por m² (batido y sello).
- Fundos: Vanguard Pisco (7 / 3), Vanguard Ica (4 / 2), Personalizado y fundos propios guardados.
- Cisterna: 10, 15, 20, 25, 30 t u otro valor (kg_cisterna = t × 1000).
- Kg/ml = dosis × ancho · Rinde (ml/cisterna) = kg_cisterna / (dosis × ancho)
- Kg por tramo = longitud × ancho × dosis · Cisternas = redondear hacia arriba(kg / kg_cisterna)
- Sobrante (kg) = cisternas × kg_cisterna − kg
