# Dulce Fuga | Aplicación web de catálogo y pedidos

**Proyecto real de digitalización comercial** · Morelia, Michoacán, México

[Ver aplicación en producción](https://dulcefuga.vercel.app/) · [Explorar el menú](https://dulcefuga.vercel.app/#menu) · [Documentación técnica](docs/MANTENIMIENTO.md)

![Vista de Dulce Fuga](public/og.png)

## Contexto y objetivo

Dulce Fuga es un emprendimiento de bebidas y postres que opera mediante entrega a domicilio. Esta aplicación web centraliza el catálogo, los precios, horarios y canales de pedido para facilitar la búsqueda de productos y dirigir a los clientes a Rappi, DiDi Food o Uber Eats.

El flujo no procesa pagos ni confirma pedidos: cada plataforma determina la cobertura, el importe final y la disponibilidad. WhatsApp funciona como canal de contacto.

## Funcionalidades

- Catálogo adaptable a dispositivos móviles y escritorio, con búsqueda y filtros en el navegador.
- Búsqueda tolerante a acentos y variantes de términos como «capuchino».
- Selección de productos y acceso a plataformas externas de entrega.
- Horario dinámico en la zona horaria de Morelia, incluidos cierres después de medianoche.
- Navegación por categorías, etiquetas accesibles y controles mediante teclado.
- Metadatos SEO, datos estructurados JSON-LD, imágenes optimizadas y analítica de interacciones.
- Despliegue estático en Vercel con cabeceras HTTP de protección.

## Tecnologías y decisiones técnicas

| Tecnología | Aplicación |
| --- | --- |
| HTML5 y CSS | Estructura semántica, interfaz adaptable y estilos |
| JavaScript nativo | Búsqueda, filtros, estado del menú, horarios e interacciones |
| Git y GitHub | Control de versiones y documentación |
| Vercel | Alojamiento estático y configuración de producción |
| Umami | Métricas de interacción sin almacenar el texto de búsqueda |

Se eligió una arquitectura estática sin dependencias de ejecución que instalar ni servidor de aplicaciones propio. Los datos del catálogo se mantienen en HTML; la lógica de interacción se separa en módulos de scripts y el estilo en hojas CSS. Este enfoque simplifica el despliegue y mantenimiento del sitio público. El panel administrativo y los datos operativos no forman parte de este repositorio.

## Ejecutar localmente

Desde una terminal, clona el repositorio y entra en la carpeta. Usa una versión vigente de Python 3 para servir los archivos; no se requiere npm, instalar dependencias ni compilar la web.

```bash
git clone https://github.com/camilapalmerinlopez-blip/Dulce_fuga.git
cd Dulce_fuga
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

En sistemas donde el ejecutable se llama `python3`, sustituye `python` por `python3`. Abre [la vista local](http://127.0.0.1:8000/). Pulsa Ctrl+C para detener el servidor. Si el puerto está ocupado, sustituye 8000 por 8001 en el comando y en la dirección. Usa siempre la carpeta `public` como raíz del servidor.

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

## Pruebas y validación

Con Node.js instalado, ejecuta las dos comprobaciones de sintaxis desde la raíz.

```powershell
node --check public/js/sitio.js
node --check public/js/menu-pedidos.js
```

En el navegador busca «mazapán», prueba el filtro «Sin café» y abre Postres desde la portada. Comprueba que el nombre elegido aparezca junto a las tres apps. La [guía de mantenimiento](docs/MANTENIMIENTO.md) incluye los resultados esperados y la revisión de producción.

## Privacidad y publicación

La búsqueda y los filtros funcionan en la página. El código del menú no guarda búsquedas en cookies ni en el almacenamiento del navegador. La página solicita fuentes a Google Fonts y carga un mapa de Google Maps al acercarse a esa sección. Los enlaces de entrega, Instagram y WhatsApp abren servicios externos. El alojamiento puede registrar solicitudes HTTP. Umami Cloud registra visitas en dulcefuga.vercel.app, productos elegidos, aperturas de apps y búsquedas sin resultados. No se envía el texto de búsqueda. Los clics no confirman ventas.

Publica el proyecto estático desde la raíz con salida en `public/`. Revisa los archivos incluidos antes de cada envío. Los documentos personales, las bases de datos, las claves y los respaldos deben quedar fuera de esa carpeta y del historial del repositorio. Las reglas de `.gitignore` y `.vercelignore` limitan qué archivos se incluyen de forma predeterminada.

## Alcance del repositorio

Este repositorio documenta únicamente la aplicación pública del negocio. Los datos internos, credenciales y sistemas administrativos se mantienen separados. Para cambios en el catálogo y pruebas funcionales, consulta la [guía de mantenimiento](docs/MANTENIMIENTO.md).
