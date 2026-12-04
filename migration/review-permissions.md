# Recursos de revisión local

La entrega de revisión local contiene 37 imágenes originales y un PDF en `migration/review/`. El archivo `manifest.json` registra la procedencia, el estado de descarga y el SHA-256. El archivo `src/content/review-media.json` vincula los recursos con las secciones del sitio. En la vista local se pueden revisar los logotipos, la fotografía grupal, las fotografías de actividades, los 11 retratos, los siete afiches, las ilustraciones originales y el resto del inventario visual.

| Material | Revisión requerida antes de publicar |
| --- | --- |
| Logotipo, isotipo y banners GRACOCC | Confirmar con la coordinación el uso institucional y la versión autorizada. |
| Fotografías y retratos | Confirmar titularidad, autorización de reproducción y los consentimientos que correspondan. |
| Afiches | Verificar quién autoriza su reproducción y las marcas o imágenes de terceros incorporadas. |
| Ilustraciones astronómicas, fondos e iconos externos | Documentar autoría, licencia, atribución y alcance de reutilización. |
| Resolución vicerrectoral | Confirmar autorización para alojar una copia y revisar su contenido antes de redistribuirla. |

La entrega anterior y su compilación de revisión son de uso local. El ZIP público conserva este registro y excluye los binarios pendientes. El workflow y la compilación normal excluyen los medios pendientes y la galería. `GRACOCC_REVIEW=1` habilita las imágenes y la galería de manera explícita. El modo de revisión se rechaza en CI y las páginas de esa versión llevan `noindex`. Antes de una futura publicación, registra las autorizaciones y prepara una compilación normal desde el código fuente.
