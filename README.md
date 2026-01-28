# Products

Esta es una SPA desarrollada con React 18 y Vite que muestra un listado de productos de Scotiabank, permitiendo búsqueda, filtrado por categoría y gestión de un carrito de compras con persistencia.

## Decisiones Técnicas

- **React Context API**: Se utilizó para el manejo del estado global del carrito, permitiendo que cualquier componente acceda y modifique el carrito de forma sencilla.
- **localStorage**: Implementado en el `CartContext` para asegurar que los productos agregados persistan tras recargar la página.
- **Simulación de Latencia**: Se utilizó un `setTimeout` de 1s al cargar los datos en `ProductList` para demostrar el manejo de estados de carga (`Cargando...`).
- **Optimización**:
    - `useMemo`: Para filtrar los productos sin recalcular innecesariamente en cada renderizado.
    - `React.memo`: En el componente `ProductItem` para evitar re-renderizados cuando el estado global cambia pero las props del componente no.
- **Accesibilidad**: 
    - Uso de etiquetas HTML semánticas (`article`, `section`, `aside`, `header`).
    - Roles ARIA (`list`, `listitem`, `dialog`).
    - `aria-label` en botones interactivos.
    - Manejo de estados `aria-live` para anuncios de carga y resultados vacíos.
- **Estilos**: Se implementó CSS puro inspirado en la estética de Scotiabank (colores, tipografía limpia).y un componente con tailwind para ver como se veia mejor

## Cómo Ejecutar el Proyecto

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en desarrollo**:
   ```bash
   npm run dev
   ```

3. **Ejecutar pruebas**:
   ```bash
   npm test
   ```