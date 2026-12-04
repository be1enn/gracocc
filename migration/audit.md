# Auditoría de migración de GRACOCC

Revisión del 4 de diciembre de 2026. El origen principal es [el sitio institucional](https://sites.google.com/unitru.edu.pe/gracocc).

## Rutas y metodología

El crawler Playwright recorrió 18 URLs públicas. Las siete semillas incluyen dos rutas de portada equivalentes. El directorio enlazó once perfiles individuales y todos respondieron en Chromium. Se revisaron los enlaces del cuerpo y del menú, las variantes de imagen, imágenes de fondo computadas y referencias a documentos. Las capturas del original están en capturas/original. Las coincidencias de página y recurso están en manifest.json y los destinos en url-map.json.

Se conservaron las dos líneas institucionales documentadas, Gravitación y Cosmología. Los términos «Campos y Cuerdas» forman parte de la identidad del grupo. Las siete fichas de eventos distinguen las fechas confirmadas de las pendientes y conservan los enlaces oficiales identificados. Los sitios de eventos se enlazan como sitios independientes.

## Recursos y reutilización

La primera pasada registró 284 filas: 18 páginas, 102 ocurrencias de recursos recuperados, 158 referencias y 6 ocurrencias inaccesibles. La descarga produjo 38 archivos únicos: 24 JPEG, 13 PNG y 1 PDF. Se deduplicaron por SHA-256 en migration/review. Esas copias, incluida la resolución vicerrectoral, se conservan como material local de revisión, fuera de public y del repositorio publicable. El inventario conserva URL de origen, descarga, hash, dimensiones y texto alternativo cuando estaba disponible.

Se puede reproducir la descarga con los scripts del repositorio. Para integrar las fotografías, afiches y el logotipo en la web de producción, falta documentar su autorización de reutilización. No se sustituyeron con fotografías inventadas. La ilustración editorial de Inicio es SVG original.

## Revisión institucional

- Actualizar la visión, cuyo horizonte publicado fue 2025.
- Confirmar la lista de ponentes de Quantum Week UNT 2026. El índice original repite la lista de 2025.
- Confirmar la fecha de Introducción a la Información Cuántica. El botón del índice apunta a Quantum Week 2025, pero Playwright confirmó el destino específico del menú bajo /iic/inicio y se usó ese enlace. El menú también proporcionó la portada institucional de Quantum Week 2025.
- Confirmar la titularidad de los identificadores duplicados. El índice de perfiles enlaza el mismo ORCID desde Gustavo Tapia y Fredy Medina, y el mismo Google Scholar desde Carlos Rodriguez y Katharine Cuba. Las fichas omiten estos enlaces pendientes.
- Revisar grados, categorías y cargos con el grupo. El índice registra a Sergio Santa María y Gustavo Tapia como magísteres. Sus páginas individuales aún indican Licenciado en Física y Bachiller en Ciencias Físicas, respectivamente. Se conservan los grados del índice y las áreas de las fichas individuales. La ficha de Fredy agrega su segundo nombre.
- Ampliar la selección inicial de tres publicaciones con un catálogo institucional. La selección usa afiliaciones que constan en Physical Review D, Physics y el repositorio académico de la Universidad de Tarapacá. Los resúmenes son redacción editorial en español basada en las fichas, con enlaces a las fuentes primarias.
- Incorporar convenios, proyectos, convocatorias y traducciones únicamente tras su revisión institucional.
- Revisar el dominio ijmcg-uta.cl si permanece sin resolver desde la red utilizada para la comprobación. Se conserva el destino que figura en el sitio original.

## Fuentes institucionales complementarias

- [Instituto de Investigación de la UNT](https://insin.unitru.edu.pe/?p=4745). Corrobora el reconocimiento, la trayectoria en proyectos y los objetivos. Registra 13 integrantes y usa categorías y líneas distintas. El directorio migrado conserva los 11 perfiles publicados por el propio grupo y deja la conciliación de ambos directorios para revisión.
- [PUCP, reseña del segundo encuentro internacional](https://departamento-ciencias.pucp.edu.pe/noticias/2nd-international-joint-meeting-cosmology-and-gravitation-ijmcg). Corrobora la cooperación académica del evento.
- [Physical Review D](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.111.043506), [Physics](https://www.mdpi.com/2624-8174/8/1/24) y [Repositorio académico de la Universidad de Tarapacá](https://investigadores.uta.cl/es/publications/revisiting-the-dynamics-of-interacting-vector-like-dark-energy/). Fichas bibliográficas con afiliación GRACOCC.

## Control de calidad del rediseño

- Instalación limpia con npm ci y Node.js 24. Astro generó 28 páginas, incluida la página 404 personalizada.
- La prueba de navegación recorre todas las páginas enlazadas y valida anclas, imágenes locales, respuesta interna y errores de consola. Comprueba que las páginas no soliciten recursos de otros orígenes durante la carga.
- Se probó el menú con teclado a 320 px y se aplicaron comprobaciones automáticas axe a Inicio, Miembros, Eventos, Publicaciones y Contacto. La comprobación automática cubre solo las reglas evaluables por la herramienta.
- El catálogo se probó en navegador con una muestra exclusiva de pruebas. Sus tres fichas de producción provienen de fuentes académicas verificadas.
- La revisión inicial de enlaces externos devolvió HTTP 200 para 36 destinos. El dominio ijmcg-uta.cl no resolvió en la red de prueba. El DOI de Physics redirigió al editor y el acceso por esa redirección recibió HTTP 403 en un reintento. El enlace directo a la ficha del editor sí respondió HTTP 200.
- Se verificaron los SHA-256 de los 38 archivos locales recuperados. El paquete de evidencia incluye 14 capturas del original y los archivos de revisión. El paquete de código incluye 12 capturas del rediseño (Inicio, Miembros, Eventos y Publicaciones en escritorio, tableta y móvil).
- La publicación en GitHub Pages requiere el repositorio institucional de destino y su configuración de Pages. El dominio definitivo sigue pendiente.
- Las cinco pruebas de Playwright pasaron tanto en la raíz como bajo /gracocc-web/. La comprobación de sitemap confirmó el prefijo en ambas configuraciones con un origen de prueba.

## Actualización de publicaciones, perfiles y eventos del 4 de diciembre de 2026

- El catálogo contiene diez registros con una afiliación que identifica explícitamente a GRACOCC: nueve artículos de revista y una prepublicación. Se contrastaron 49 DOI candidatos de ORCID, la búsqueda por afiliación en OpenAlex, Crossref, los directorios del equipo y los registros editoriales, arXiv y SCOAP3. La búsqueda pública no permite certificar que el inventario sea exhaustivo. Se deduplicaron las versiones de un mismo trabajo, se omitieron presentaciones y resúmenes de congreso y se descartaron los trabajos que solo mencionan al grupo en agradecimientos, pertenencia del autor o referencias. Cada ficha registra la afiliación y los autores a los que corresponde.
- Los metadatos de la editorial y [la afiliación original indexada en OpenAlex](https://api.openalex.org/works/W4401759346?select=authorships) respaldan la ficha de Journal of Mathematical Analysis and Applications. Se usa el año 2025 del número de revista. [Springer](https://link.springer.com/article/10.1007/s40840-023-01637-5), [SCOAP3](https://repo.scoap3.org/records/108777) y [el texto de arXiv](https://arxiv.org/html/2609.38031) ofrecen otros ejemplos de afiliación verificable.
- Se resolvió la duplicación de ORCID en las fichas de Gustavo y Fredy mediante el [registro público de Gustavo](https://pub.orcid.org/v3.0/0000-0002-7707-6607/person) y el [directorio de Fredy en CONCYTEC](https://ctivitae.concytec.gob.pe/appDirectorioCTI/VerDatosInvestigador.do?id_investigador=319511). Quedó pendiente verificar el ORCID de Katherine Emilia Santos Cortijo.
- El curso de Introducción a la Información Cuántica ya finalizó. El cronograma en la [descripción oficial](https://sites.google.com/unitru.edu.pe/iic/curso/descripci%C3%B3n) detalla las clases del 13 de diciembre de 2025 al 21 de febrero de 2026. El afiche indica abril como cierre general, con precisión de mes, y la [página de certificados](https://sites.google.com/unitru.edu.pe/iic/certificaci%C3%B3n) confirma que están disponibles. El [canal de YouTube](https://www.youtube.com/@GRACOCC_FISICA_UNT) figura como canal oficial en la página de acceso al curso y en Quantum Week UNT 2026.

## Alcance editorial del catálogo

El catálogo se limita a Cosmología y Gravitación por indicación del equipo. Los seis trabajos matemáticos identificados durante la revisión anterior quedan fuera de este sitio. Las fichas conservan la autoría bibliográfica completa. El filtro de autor y la búsqueda solo indexan a los autores con afiliación GRACOCC declarada en el artículo.

## Directorio de antiguos integrantes

La búsqueda en el sitio de GRACOCC y en fuentes institucionales públicas no encontró un listado que confirmara quiénes dejaron el grupo. El directorio queda habilitado con un estado vacío en ambos idiomas. Una ausencia o diferencia entre directorios históricos y actuales no se considera evidencia suficiente.
