# Guía de Diseño de Iris (Sistema de Inventario de Sarahi)

Este documento sirve como base técnica y visual para el diseño de la interfaz de usuario de **Iris**. Su objetivo es garantizar la coherencia visual, el uso correcto de los tokens de estilo y la adopción de los patrones de interacción ya implementados en el proyecto.

---

## 1. Filosofía de Diseño

El diseño de Iris es moderno, limpio y de aspecto premium, apoyado en el **glassmorphism** (efectos de cristal esmerilado translúcido) y en paletas de colores suaves y pasteles. La interfaz se siente "viva" gracias a micro-interacciones sutiles, transiciones suaves y animaciones de entrada escalonadas, todo ello sin comprometer la legibilidad ni la usabilidad de una herramienta de gestión.

---

## 2. Paleta de Colores y Tokens CSS (Variables)

Los tokens de diseño fundamentales están definidos en [globals.css](file:///c:/Users/josee/Programacion/NextJS/iris/frontend/app/globals.css) bajo el selector `:root`:

| Variable CSS | Valor | Propósito / Uso |
| :--- | :--- | :--- |
| `--background` | `linear-gradient(135deg, #dbd0b7 0%, #ffe0b2 35%, #f3cfe8 65%, #edd7fb 100%)` | El degradado dinámico de fondo de la app (cálido, pastel). |
| `--foreground` | `rgba(0, 0, 0, 0.25)` | Capa translúcida oscura para tarjetas, navbars y toolbars (legibilidad mejorada). |
| `--primary-text-color` | `rgb(55, 55, 55)` | Texto principal sobre fondos claros (degradado) — oscurecido para mejor contraste AA+. |
| `--secondary-text-color` | `white` | Texto destacado, precios y contraste sobre las capas oscuras. |
| `--glass-text-color` | `rgba(255, 255, 255, 0.7)` | **Nuevo.** Texto secundario sobre superficies glass (descripciones, SKUs, badges). |
| `--border` | `1px solid rgba(0, 0, 0, 0.35)` | Bordes más visibles para delimitar tarjetas y contenedores. |
| `--placeholder-color` | `rgba(0, 0, 0, 0.5)` | Placeholder en inputs — opacidad aumentada para legibilidad. |
| `--background-input` | `linear-gradient(90deg, rgba(219, 208, 183, 1) 0%, rgba(237, 215, 251, 0.2) 100%)` | Fondo degradado para inputs de texto. |
| `--background-dropdown` | `linear-gradient(90deg, rgba(219, 208, 183, 0.8) 0%, rgba(237, 215, 251, 0.2) 100%)` | Fondo degradado con opacidad para dropdowns y menús contextuales. |
| `--corner-radius` | `5px` | El radio estándar de las esquinas en la aplicación. |
| `--max-width` | `1240px` | Ancho máximo de los contenedores de página centrados. |
| `--padding-container` | `40px 20px` | Margen interno de los contenedores principales. |

---

## 3. Tipografía y Estilo de Texto

La tipografía base del sistema es **Geist** (cargada mediante `next/font/google`), con Arial/Helvetica como fallback. Las variables CSS `--font-geist-sans` y `--font-geist-mono` están inyectadas en la etiqueta `<html>` desde [layout.tsx](file:///c:/Users/josee/Programacion/NextJS/iris/frontend/app/layout.tsx), lo que permite su uso global.

El body tiene `line-height: 1.6` para una lectura cómoda, y `-webkit-font-smoothing: antialiased` para renderizado suave en pantalla.

### Jerarquía Tipográfica

| Token / Contexto | Color | Tamaño típico | Peso |
| :--- | :--- | :--- | :--- |
| `--primary-text-color` (fondo claro) | `rgb(55, 55, 55)` | `0.85rem` (body) – `1.4rem` (h1) | 400–600 |
| `--secondary-text-color` (glass, títulos) | `white` | `0.85rem` – `1.6rem` | 600–700 |
| `--glass-text-color` (glass, secundario) | `rgba(255, 255, 255, 0.7)` | `0.65rem` – `0.875rem` | 500–600 |

---

## 4. Efectos Visuales y Micro-Interacciones

### Glassmorphism (Efecto de Cristal)
Casi todos los componentes flotantes o contenedores destacados (como la barra de búsqueda en foco, el navbar del inventario y las tarjetas de productos) usan el efecto de cristal.
*Patrón de estilo:*
```css
background: var(--foreground); /* Capa oscura translúcida */
backdrop-filter: blur(16px);
-webkit-backdrop-filter: blur(16px);
border: var(--border);
```

### Animaciones Staggered (Entrada Escalonada)
Tanto las tarjetas en cuadrícula como los elementos de la lista se renderizan con un retraso en su animación de entrada para crear una sensación fluida de carga.
- En la cuadrícula (Grid), se inyecta `style={{ animationDelay: `${index * 50}ms` }}`.
- En la lista (List), se inyecta `style={{ animationDelay: `${index * 40}ms` }}`.
- Animación base (`cardEntrance`):
  ```css
  @keyframes cardEntrance {
    from {
      opacity: 0;
      transform: translateY(20px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  ```

### Efecto Hover en Tarjetas e Imágenes
- **Tarjetas de Producto**: Se elevan sutilmente en el eje Y (`transform: translateY(-4px)`) y proyectan una sombra difusa (`box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15)`).
- **Imágenes**: La imagen hace zoom suave al pasar el cursor:
  ```css
  .image {
    transition: transform 0.4s ease;
  }
  .card:hover .image {
    transform: scale(1.05);
  }
  ```

---

## 5. Arquitectura de las Vistas Existentes

### A. Dashboard (`app/dashboard`)
- Diseño minimalista, centrado vertical y horizontalmente en pantalla.
- Utiliza el componente `DashboardLink`, el cual renderiza tarjetas cuadradas (`aspect-ratio: 1/1`) de tipo cristal con bordes grises suaves y SVGs interactivos.

### B. Vista de Catálogo/Inventario (`app/inventory`)
Construida de forma modular con los siguientes subcomponentes de interacción:
- **Navbar & Toggle**:
  - Cuenta con un interruptor para cambiar entre vista "Galería" e "Lista".
  - Al cambiar de vista, los iconos hacen un efecto de escala tipo "pop" (`@keyframes iconPop`) y los textos aparecen con un deslizamiento vertical (`@keyframes labelFade`).
- **Buscador con Combobox Autocompletable**:
  - Input colapsado a la derecha que se expande al 100% de la barra al hacer foco (`transition: width 0.3s ease`).
  - Dropdown flotante con scroll inteligente, temporizador de auto-desvanecimiento tras inactividad y visualización detallada del producto (incluyendo códigos monoespaciados, colores en puntos CSS, tallas en badges y etiquetas de categoría).
- **Vista de Galería (Grid)**:
  - Rejilla responsiva adaptable (`grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`).
  - Soporta el enfoque de imágenes dinámico basado en **Hotspot** y **Crop** de Sanity (utilizando `objectPosition` y `clipPath: inset(...)` en línea).
- **Vista de Lista (List)**:
  - **SizePicker**: Slider interactivo y táctil personalizado que manipula el tamaño visual de las imágenes en las filas (`XS`, `S`, `M`, `L`, `XL`) mediante Pointer Events de HTML.
  - **Filas de Lista (`ListItem`)**: Filas compactas con efecto de flecha indicadora deslizante al hacer hover y previsualización rápida de colores/tallas.

### C. Formulario de Creación (`app/add-new`)
- **ImageUploader (Editor Visual de Hotspot y Crop)**:
  - Interfaz avanzada interactiva que permite a Sarahi arrastrar el punto focal de la imagen e indicar los recortes superior, inferior, izquierdo y derecho mediante selectores visuales o barras de rango.
- **ColorSelector**:
  - Selector flotante que previsualiza los círculos de colores activos. Permite añadir colores al vuelo conectándose con la API del backend de Sanity en tiempo real.
- **ReferenceSelector**:
  - Componente genérico para gestionar referencias de tallas y categorías con formularios rápidos incrustados para la creación de nuevos ítems en la base de datos.

---

## 6. Reglas de Diseño para Futuras Vistas

Para implementar nuevas páginas (como la vista detallada de un producto, la sección de Stock o analíticas) y mantener una consistencia perfecta, sigue estas directrices:

1. **Uso de CSS Modules**: No utilices estilos globales ni frameworks de utilidad para elementos específicos. Cada componente React debe tener su propio archivo `.module.css`.
2. **Encapsulamiento de Formularios**: Los campos de entrada deben seguir el esquema translúcido oscuro:
   ```css
   background: rgba(0, 0, 0, 0.45);
   border: none;
   color: #f0f0f0;
   border-radius: var(--corner-radius);
   ```
3. **Consistencia en Contenedores Cristalizados**: Todo panel flotante o menú contextual debe usar `backdrop-filter: blur(16px)` y `background: var(--foreground)`.
4. **Respeta los Puntos de Interrupción (Responsive)**:
   - Pantalla móvil grande (`< 768px`): El contenedor del grid reduce las columnas y las filas del formulario colapsan a una sola columna.
   - Pantalla móvil pequeña (`< 480px`): Las tarjetas del catálogo pasan a un grid compacto de 2 columnas con imágenes cuadradas (`1/1`) para optimizar el espacio.
5. **Transiciones en todo Estado Interactivo**: Cualquier elemento con estado hover o focus debe transicionar suavemente (`transition: all 0.2s ease` o `transition: transform 0.3s ease`).
6. **Estados Vacíos o de Carga**: Sigue la estética del `emptyState` de la lista: fondos esmerilados, bordes discontinuos (`dashed`), iconos en opacidad baja (`opacity: 0.15` a `0.5`) y mensajes claros.

---

## 7. Mejoras de Legibilidad (v2.0)

### Problemas Resueltos

| Problema | Síntoma | Solución |
| :--- | :--- | :--- |
| **Contraste insuficiente en texto principal** | `rgb(112,112,112)` sobre degradado pastel ~2.3:1 | Oscurecido a `rgb(55,55,55)` — contraste ~8.5:1 (AAA) |
| **Texto invisible en body** | Body usaba `var(--foreground)` = `rgba(0,0,0,0.2)` | Cambiado a `var(--primary-text-color)` |
| **Texto gris sobre glass ilegible** | `--primary-text-color` en glass ~1.2:1 | Nueva variable `--glass-text-color` (blanco al 70%) |
| **Placeholders invisibles** | `rgba(0,0,0,0.2)` apenas visible | Aumentado a `rgba(0,0,0,0.5)` |
| **Fuente Geist sin aplicar** | layout.tsx tenía `className={""}` | Clases inyectadas en `<html>` |
| **Falta line-height** | Body sin espaciado vertical | `line-height: 1.6` añadido |
| **Bordes demasiado sutiles** | `rgba(0,0,0,0.2)` se perdían | Aumentado a `rgba(0,0,0,0.35)` |
| **Glass overlay tenue** | Poco contraste para texto blanco | `--foreground` de 0.2 → 0.25 |

### Valores Ajustados en `:root`

| Variable | Antes | Después |
| :--- | :--- | :--- |
| `--foreground` | `rgba(0,0,0,0.2)` | `rgba(0,0,0,0.25)` |
| `--primary-text-color` | `rgb(112,112,112)` | `rgb(55,55,55)` |
| `--placeholder-color` | `rgba(0,0,0,0.2)` | `rgba(0,0,0,0.5)` |
| `--border` | `rgba(0,0,0,0.2)` | `rgba(0,0,0,0.35)` |

### Nueva Variable

| Variable | Valor | Propósito |
| :--- | :--- | :--- |
| `--glass-text-color` | `rgba(255,255,255,0.7)` | Texto secundario sobre superficies glass |

### Archivos Modificados

| Archivo | Cambio |
| :--- | :--- |
| `frontend/app/globals.css` | Tokens actualizados, body mejorado |
| `frontend/app/layout.tsx` | `className` con fuentes Geist |
| `frontend/app/dashboard/page.module.css` | Color hardcoded → `--primary-text-color` |
| `frontend/app/inventory/[title]/page.module.css` | `--primary-text-color` → `--glass-text-color` (5 clases) |
| `frontend/components/Inventory/Grid/GrodItem/GridItem.module.css` | `--primary-text-color` → `--glass-text-color` (3 clases) |
| `frontend/components/Inventory/List/ListItem/ListItem.module.css` | `--primary-text-color` → `--glass-text-color` (3 clases) |
| `frontend/components/Inventory/List/List.module.css` | `--primary-text-color` → `--glass-text-color` (2 clases) |
| `frontend/components/Inventory/List/SizePicker/SizePicker.module.css` | `--primary-text-color` → `--glass-text-color` |
| `frontend/components/Inventory/Navbar/Search/Search.module.css` | `--primary-text-color` → `--glass-text-color` (4 clases) |
| `frontend/components/Inventory/ProductDetail/ProductCard.module.css` | `--primary-text-color` → `--glass-text-color` |
| `frontend/components/Inventory/ProductDetail/SellModal/SellModal.module.css` | `--primary-text-color` → `--glass-text-color` (3 clases) |
