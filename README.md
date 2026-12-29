# Center Motos PC 1.0.0
Aplicación de escritorio Windows para catálogo y consulta de repuestos de motocicletas del mercado argentino.

## Desarrollo
- Node.js LTS
- `npm install`
- `npm run dev`

## Compilar instalador Windows
- `npm run dist:win`

## Principios
- Proyecto independiente de Lubricenter.
- Datos locales y catálogo inicial editable como siguiente etapa.
- No se incluyen integraciones pagas ni WEGA.
- Las compatibilidades no se inventan: requieren verificación por modelo, año, código o medidas.
- La interfaz usa identidad tipográfica y paleta negra/amarilla de Center Motos. Incorporar el archivo oficial del logo al paquete de recursos antes del instalador final.

## Estado de esta entrega
Base inicial de Electron + Vite y pantalla de consulta del catálogo. No es todavía un instalador compilado ni una validación completa en Windows.
