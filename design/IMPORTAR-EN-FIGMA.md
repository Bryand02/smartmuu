# SmartMuu - Entregables Figma / FigJam

## Archivos listos para importar

- `smartmuu-flujo-compra.svg`: mapa del flujo critico para FigJam o una pagina de Figma.
- `smartmuu-wireframes-low-fi.svg`: lamina vectorial con 9 pantallas mobile-first del prototipo.

Los archivos son SVG editables. Figma permite importarlos arrastrandolos al lienzo. El formato nativo `.fig` se genera despues desde Figma mediante `File > Save local copy`.

## Importacion

1. Crea un archivo nuevo en Figma llamado `SmartMuu - Compra primer animal`.
2. Arrastra `smartmuu-wireframes-low-fi.svg` al lienzo.
3. Crea una pagina llamada `Flujo usuario` y arrastra `smartmuu-flujo-compra.svg`.
4. En la pagina de wireframes, separa cada pantalla con `Ungroup` y colocala dentro de un frame `390 x 844`.
5. Nombra los frames `01 Inicio`, `02 Catalogo`, `03 Detalle Gallina`, `04 Registro`, `05 Resumen`, `06 Pago`, `07 Confirmacion`, `08 Mi Granja`, `09 Perfil Lola`.

## Conexiones de prototipo

| Frame origen | Hotspot | Frame destino |
| --- | --- | --- |
| 01 Inicio | Comprar mi primer animal | 02 Catalogo |
| 02 Catalogo | Comprar / Apadrinar | 03 Detalle Gallina |
| 03 Detalle Gallina | Apadrinar esta gallina | 04 Registro |
| 04 Registro | Crear cuenta y continuar | 05 Resumen |
| 05 Resumen | Continuar al pago | 06 Pago |
| 06 Pago | Confirmar pago | 07 Confirmacion |
| 07 Confirmacion | Ver a Lola en Mi Granja | 08 Mi Granja |
| 08 Mi Granja | Ver perfil | 09 Perfil Lola |
| 09 Perfil Lola | Flecha volver | 08 Mi Granja |

Configura cada conexion con `On click > Navigate to > Instant`.

## Entrega como `.fig`

Una vez importados los SVG y conectadas las interacciones:

1. Comparte el enlace de Figma para testeo.
2. Para entregar un archivo descargable, selecciona `File > Save local copy`.
3. Figma generara el archivo `.fig` nativo con las pantallas y enlaces del prototipo.
