# Puerto Ají — Catálogo web

Catálogo estático de Puerto Ají (maderas autóctonas de las Sierras de San Luis, torneadas a mano y
grabadas a láser). Sin build: HTML + CSS + JS vanilla, publicado con GitHub Pages en
**https://puertoaji.com.ar**.

## Editar productos y precios

Todo el catálogo está en [`data/productos.json`](data/productos.json):

| Campo | Qué es |
|---|---|
| `actualizado` | Fecha de los precios (`AAAA-MM-DD`), se muestra al pie del catálogo |
| `whatsapp` | Número para los pedidos (formato internacional, sin `+`) |
| `productos[].variantes` | Lista de `{ "nombre", "precio" }` (ej. Unidad, Set × 2, Grande) |
| `productos[].descuento` | % OFF pagando en 1 pago; el precio con descuento se calcula solo |
| `productos[].fotos` | Archivos dentro de `img/productos/` (la primera es la portada) |
| `productos[].destacado` | `true` lo muestra primero con etiqueta "Destacado" |
| `productos[].disponible` | `false` lo oculta del catálogo sin borrarlo |
| `productos[].categoria` | Uno de los `id` de `categorias` |

Si `precio` es `null` se muestra "Consultar precio".

## Fotos

- Formato WebP, ~1200 px de lado, < 200 KB. Ponerlas en `img/productos/` y listarlas en `fotos`.
- Logo y favicon en `img/marca/`.

## Probar local

```
npx serve -l 5500 .
```

y abrir http://localhost:5500.

## Publicar

Cada `git push` a `main` se publica solo en GitHub Pages (tarda ~1 minuto).
