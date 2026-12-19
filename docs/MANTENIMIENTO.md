# Mantener y publicar Dulce Fuga

## Editar el menú

1. Busca el producto en `public/index.html`. Cada fila de la carta tiene `data-tags`, un enlace con `data-product`, un precio en `.p` y, cuando corresponde, una descripción en `.d`.
2. Para añadir un producto, duplica una fila de su categoría. Ajusta el nombre visible y el nombre completo que se mostrará al pedir. Los identificadores de elemento deben ser únicos.
3. Usa `nuevo`, `casa` y `sc` para los filtros «Nuevos», «De la casa» y «Sin café». Separa las etiquetas con espacios y revisa que los distintivos visibles coincidan. Confirma los ingredientes antes de asignar `sc`.
4. Si el producto aparece en Favoritos, actualiza también su ficha y su precio. Si cambia el intervalo de precios, revisa `priceRange` en el JSON-LD.
5. Al cambiar una categoría, actualiza sus enlaces, su identificador y el selector móvil. Conserva los enlaces utilizados en QR y campañas.

## Horarios, imágenes y contacto

El horario se calcula en `America/Mexico_City` con `openingHoursSpecification` del JSON-LD. Mantén los siete días cubiertos, actualiza la tabla visible y revisa los avisos nocturnos. Una apertura a las 14:00 con cierre a la 01:00 incluye la madrugada siguiente.

Guarda las fotos web en `public/images/`. Asigna dimensiones y texto alternativo. Revisa los nombres nuevos en las dos listas de exclusión. Si cambia el dominio principal, actualiza el enlace canónico, Open Graph, JSON-LD y los QR. Comprueba los enlaces de pedido en cada sección y el teléfono en el pie, WhatsApp y JSON-LD.

## Pruebas antes de publicar

Ejecuta las comprobaciones del [README](../README.md). Con el catálogo de diciembre de 2026, los resultados esperados son los siguientes.

| Prueba | Resultado esperado |
| --- | --- |
| Abrir `/#menu` sin filtros | 59 productos |
| Buscar «capuchino» y «cappuccino» | Las mismas tres bebidas |
| Abrir `/#mazapan` | Capuchino y malteada de mazapán |
| Aplicar «Sin café» a esa selección | Solo la malteada |
| Buscar un término inexistente y pulsar «Ver todo el menú» | Se recupera la carta completa |
| Abrir Postres tras filtrar por café | La categoría se ve y se puede elegir una galleta |
| Seleccionar una bebida o un favorito | Aparecen el nombre y las tres plataformas |
| Revisar el horario a las 00:59 y 01:00 del sábado | El estado cambia de abierto a cerrado |
| Pulsar Tab al entrar y activar «Saltar al menú» | El foco llega al menú |
| Revisar en celular y escritorio | El texto, los precios y los controles se ven completos |

## Publicación y recuperación

El proyecto de Vercel se llama `dulcefuga`. La configuración del repositorio utiliza la raíz del proyecto, con salida en `public/` y sin compilación. El servidor local de Python sirve archivos y las cabeceras de producción se comprueban en Vercel.

El remoto local apunta a `camilapalmerinlopez-blip/Dulce_fuga`. Vercel publica automáticamente los cambios que llegan a `main`. Comprueba en el proyecto `dulcefuga` que el despliegue de producción corresponda al commit y tenga el estado `Ready`. Antes de integrar cambios confirma el acceso, el historial remoto y la rama de producción. Si la copia local carece de historial, trabaja en una copia limpia del repositorio conectado y transfiere solo los archivos revisados. Evita sobrescribir el historial remoto.

```powershell
git status --short --untracked-files=all
git diff --check
git diff --cached --name-only
```

Comprueba que la lista preparada incluya solo archivos del sitio y su documentación. `.gitignore` no afecta a archivos ya versionados. Revisa la vista previa antes de promoverla. En una subida directa usa únicamente los recursos públicos y la configuración correspondiente a la raíz de esa subida.

Tras publicar, abre la portada, el menú, una imagen y el QR. En PowerShell puedes consultar la respuesta con el siguiente comando.

```powershell
(Invoke-WebRequest -Uri 'https://dulcefuga.vercel.app/' -Method Head).Headers
```

Revisa HTTPS, `Strict-Transport-Security`, `Content-Security-Policy`, `Permissions-Policy`, `Referrer-Policy`, `X-Content-Type-Options` y `X-Frame-Options`. Si agregas un recurso externo, comprueba su origen y ajusta únicamente la directiva necesaria. Evita insertar texto de búsquedas como HTML.

Si falla una función esencial, restaura en Vercel el último despliegue de producción verificado. Repite las pruebas en el dominio público y corrige el código antes de volver a publicar.
