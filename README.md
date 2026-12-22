# prometeo-web

Sitio institucional de **Prometeo** — [prometeo.com.ar](https://prometeo.com.ar). Presenta las soluciones de la empresa (Prometeo ERP, software a medida, campañas de marketing, automatizaciones, tableros, integraciones, soporte) y el producto **CobraYa**.

Sitio estático: HTML + CSS + JS sin build ni dependencias.

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html` | Página única con todas las secciones |
| `css/base.css` | Colores, tipografía, botones y encabezado |
| `css/sections.css` | Portada (la calle), un día de negocio y demás secciones |
| `js/site.js` | Menú móvil, sol del reloj, gráfico de ventas, persianas, formulario |
| `404.html` | Página de error (rutas absolutas: se sirve desde cualquier URL) |
| `robots.txt`, `sitemap.xml`, `favicon.ico` | Buscadores e ícono |
| `assets/` | Logo (`prometeo-mark.svg`) y logos de clientes |

## Correr en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

El formulario necesita la access key de Web3Forms. En local se toma de `localStorage`:

```js
localStorage.setItem('w3fkey', 'TU_KEY')
```

## Deploy

Cada push a `main` publica en GitHub Pages (`.github/workflows/deploy.yml`). El dominio `prometeo.com.ar` apunta al sitio vía Cloudflare.

- Se publica solo lo que el workflow copia a `_site/`. Un archivo nuevo en la raíz hay que sumarlo ahí.
- El workflow reemplaza `__WEB3FORMS_KEY__` en `index.html` por el secret **`WEB3FORMS_KEY`** del repo. Sin ese secret el deploy falla a propósito.
- La key queda visible en el HTML publicado (inevitable en un sitio estático); el secret solo evita que figure en el repo.

## La calle de la portada

Es un SVG dentro de `index.html` (`#calle`). El contacto muestra la misma calle con `<use>`: cambian solo las variables de color y la posición de las persianas (`.de-noche` en `css/sections.css`). Lo que se dibuje arriba aparece abajo de noche.

## Agregar un cliente

1. Subir el logo a `assets/` (cuadrado, 540 px: se muestra a 180).
2. Copiar un `<li>` de `.vidriera` en `index.html` y cambiar logo, nombre, rubro e Instagram. La grilla está pensada para 5: con más, ajustar `.vidriera` en `css/sections.css`.

## Agregar un interés al formulario

Sumar un `<option>` en `#f-interes`. Si un botón debe preseleccionarlo, ponerle `data-interes="<texto exacto de la opción>"`.
