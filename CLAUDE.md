# Puerto Ají — notas del proyecto

Catálogo web estático (HTML + `data/productos.json` + JS vanilla) en GitHub Pages.
Repo público `JorgeSantilli/puerto-aji`. Dominio `puertoaji.com.ar` (DNS en Cloudflare);
`puertoají.com.ar` redirige 301 al principal.

DNS: NS `kyle`/`nelly.ns.cloudflare.com`. `puertoaji.com.ar` → registros A/AAAA de GitHub Pages en
"Solo DNS" (sin proxy, si no GitHub no renueva el cert). `puertoají.com.ar` (`xn--puertoaj-j2a`) →
A 192.0.2.1 con proxy + Redirect Rule 301 a `https://puertoaji.com.ar` + ruta.
Si el cert de Pages se traba: quitar y volver a poner el dominio (`gh api -X PUT .../pages`), y luego
`git pull` (GitHub commitea el CNAME).

## Reglas
- **No poner nombres de personas** en el sitio, commits ni textos: la dueña no quiere figurar.
  La marca habla como "Puerto Ají" y la mascota "Capitán Quelopario" (ají rojo pirata).
- Pedidos solo por WhatsApp `5492664830202` (botón por producto con mensaje pre-armado).
- Descuento por pago en 1 pago varía por producto (5% o 10%): campo `descuento`.

## Fuentes
- Instagram @puertoaji: publica "FICHA DE PRODUCTO #N" con descripción, medidas y precio → de ahí
  sale `productos.json` (fichas 1–15 relevadas el 2026-12-12; 6, 7 y 8 no llevan número en IG).
- Facebook: perfil (no página) id 61592674946944 — no está en SMPost.
- Drive (compartido por la cuenta de la marca): carpeta `1A_En0I1bRTeqxrphVUBNEIRMYHO2GxFa` con logos
  y fotos sueltas. Archivos privados: bajarlos con la sesión del usuario, no hay link público.
  De ahí salen solo los assets de marca (`img/marca/`).
- **Fotos de producto = las del carrusel de cada ficha en Instagram** (no las del Drive: no tienen
  nombre y es fácil asignarlas mal). Archivo `img/productos/<id>-<n>.webp`, cuadradas ≤1000 px.

## Estructura
- `index.html` secciones: hero, catálogo, maderas, cómo comprar, footer.
- `js/app.js` renderiza cards, filtros por categoría, modal (`#p-<id>` abre un producto directo).
- `css/styles.css` paleta: crema `#f6ecdd`, madera `#8a5a33`, ají `#c8321e`, tinta `#2b1d14`.
  Tipos: Fraunces (títulos), Nunito Sans (texto), Pirata One (acentos).
- Preview local: `.claude/launch.json` → `npx serve -l 5500 .`

## Analytics y Search Console
GA4 propiedad `569550808` (`G-H21EC4L4SC`, cuenta Analytics "Puerto Ají"), tag en el `<head>` de
`index.html`. Search Console `https://puertoaji.com.ar/` verificado por meta (no borrar el
`google-site-verification`), `sitemap.xml` enviado. Se consultan desde MCP-SMPost (`ga_*`, `gsc_*`).
