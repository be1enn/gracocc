# Auditoría de producción de GRACOCC

## Indexación y búsqueda

La compilación pública permite el rastreo en `robots.txt` y prescinde de directivas `noindex` y `nofollow`. Las rutas en español e inglés incluyen títulos, metadescripciones y datos Schema.org. Al configurar `SITE_URL`, Astro añade URL canónicas, etiquetas `hreflang` recíprocas, la tarjeta Open Graph y el índice de sitemaps con las URL de ese origen. El mapa excluye las páginas de error y las interfaces de búsqueda interna.

El `dist/` entregado se compiló en modo producción sin origen público. Los metadatos que requieren un origen absoluto y los sitemaps se generan al recompilar con el origen real. Se verificó la generación en un subdirectorio de prueba. GitHub Actions obtiene ambos valores de Pages.

Para una propiedad de prefijo de URL de Search Console, define la variable de repositorio `GOOGLE_SITE_VERIFICATION` con el valor de `content` de la etiqueta entregada por Google. Después de publicar, verifica la propiedad y envía `sitemap-index.xml`. Una propiedad de dominio se verifica por DNS. [Verificación de propiedad](https://support.google.com/webmasters/answer/9008080?hl=es) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=es)

El catálogo vincula cuatro publicaciones verificadas por afiliación. Schema.org describe los artículos y enlaza a sus DOI. Las fichas bibliográficas y resúmenes editoriales carecen de páginas propias de artículo con el resumen íntegro de los autores o el texto completo. Las etiquetas `citation_*` quedan reservadas para futuras páginas individuales con material autorizado que cumpla los requisitos. [Criterios de Google Scholar](https://scholar.google.com/intl/en/scholar/inclusion.html)

## Recursos y autorizaciones

La lista `approved-assets.json` carece de aprobaciones para los originales recuperados. Los 38 archivos de revisión se conservan en el proyecto local y en la entrega de revisión previa. El ZIP público conserva su inventario y excluye los binarios con permisos pendientes. El sitio sirve el símbolo vectorial creado para el proyecto, las ilustraciones propias en el código, la tarjeta social derivada de ese símbolo y las fuentes Montserrat y Poppins con licencias OFL incluidas.

La tarjeta de 1200 × 630 es un PNG de paleta optimizada de 12 KB. Para generar variantes WebP de una imagen recuperada, registra su permiso y hash antes de ejecutar `npm run optimize`. Consulta [el registro de permisos](review-permissions.md).

## Enlaces y pruebas

El dominio independiente del primer IJMCG dejó de resolver. Su ficha dirige a la reseña publicada por la universidad anfitriona. El enlace directo al editor del artículo de Nuclear Physics B devolvía 403 en la comprobación automática. La ficha enlaza a SCOAP³ y conserva el DOI. [Universidad de Tarapacá](https://www.uta.cl/index.php/2024/10/21/cientificos-de-todas-partes-del-mundo-se-reunieron-en-la-utarapaca-para-el-primer-encuentro-de-cosmologia-y-gravitacion-organizado-en-la-region/) · [SCOAP³](https://repo.scoap3.org/records/108777)

Los 55 destinos HTTPS de la compilación final devolvieron HTTP 200 tras seguir redirecciones. Once pruebas pasaron en el subdirectorio de prueba. Chromium recorrió 60 HTML a 390 px sin desbordamientos ni errores de ejecución. Seis vistas pasaron axe en tema claro y oscuro. El conjunto de recursos transferidos por vista en frío fue de 76 a 79 KB aproximadamente. La primera pintura con contenido se midió entre 108 y 264 ms con CPU ralentizada 4× en local y sin latencia de red artificial. El rendimiento real depende del alojamiento y de las condiciones de cada visita.
