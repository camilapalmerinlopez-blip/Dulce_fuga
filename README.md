# Dulce Fuga · Menú a domicilio en Morelia

Sitio estático en español de México. Permite buscar bebidas y postres, consultar precios y horarios, y elegir Rappi, DiDi Food o Uber Eats. Cada plataforma confirma la cobertura, el importe final y el pedido. WhatsApp sirve como canal de contacto.

[Inicio](https://dulcefuga.vercel.app/) · [Menú](https://dulcefuga.vercel.app/#menu) · [Horario y zona](https://dulcefuga.vercel.app/#horario) · [Mantenimiento](docs/MANTENIMIENTO.md)

## Ejecutar en Windows

Abre PowerShell en la carpeta de este README. Necesitas Python 3.7 o posterior para servir los archivos. La web utiliza HTML, CSS y JavaScript nativo y se ejecuta en el navegador.

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Abre [la vista local](http://127.0.0.1:8000/). Pulsa Ctrl+C para detener el servidor. Si el puerto está ocupado, sustituye 8000 por 8001 en el comando y en la dirección. Usa siempre la carpeta `public` como raíz del servidor.

## Estructura

| Ruta | Función |
| --- | --- |
| `public/index.html` | Contenido, precios, enlaces, horarios y datos estructurados JSON-LD |
| `public/css/sitio.css` | Estilos generales, adaptación a pantalla y navegación con teclado |
| `public/css/menu-pedidos.css` | Ajustes del menú, favoritos y pedidos |
| `public/js/sitio.js` | Hora de Morelia, apertura, cierre de madrugada y categoría visible |
| `public/js/menu-pedidos.js` | Búsqueda local, filtros, campañas y selección de producto |
| `public/images/` | Fotografías de portada y favoritos |
| `public/qr-menu.png` | QR que abre el menú |
| `vercel.json` | Directorio público y cabeceras HTTP de producción |

## Verificar un cambio

Con Node.js instalado, ejecuta las dos comprobaciones de sintaxis desde la raíz.

```powershell
node --check public/js/sitio.js
node --check public/js/menu-pedidos.js
```

En el navegador busca «mazapán», prueba el filtro «Sin café» y abre Postres desde la portada. Comprueba que el nombre elegido aparezca junto a las tres apps. La [guía de mantenimiento](docs/MANTENIMIENTO.md) incluye los resultados esperados y la revisión de producción.

## Privacidad y publicación

La búsqueda y los filtros funcionan en la página. El código del menú no guarda búsquedas en cookies ni en el almacenamiento del navegador. La página solicita fuentes a Google Fonts y carga un mapa de Google Maps al acercarse a esa sección. Los enlaces de entrega, Instagram y WhatsApp abren servicios externos. El alojamiento puede registrar solicitudes HTTP. Umami Cloud registra visitas en dulcefuga.vercel.app, productos elegidos, aperturas de apps y búsquedas sin resultados. No se envía el texto de búsqueda. Los clics no confirman ventas.

Publica el proyecto estático desde la raíz con salida en `public/`. Revisa los archivos incluidos antes de cada envío. Los documentos personales, las bases de datos, las claves y los respaldos deben quedar fuera de esa carpeta y del historial del repositorio. Las reglas de `.gitignore` y `.vercelignore` limitan qué archivos se incluyen de forma predeterminada.
