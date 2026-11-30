# Revisión de publicación

Fecha de revisión: 30 de noviembre de 2026.

## Alcance editorial contrastado

- **Perfil:** formación en Ingeniería Electrónica, Robótica y Mecatrónica, robótica y automatización industrial avanzada y especialización en IA, contrastadas con el CV local y la actualización del titular. No se publican teléfono, CV original ni datos personales adicionales.
- **P010 / Lucy:** se contrasta el README remoto y la documentación de simulación el 30/11/2026. Plataforma física operativa, con pruebas funcionales documentadas de teleoperación y sensor frontal; no se declara aceptación completa de control, odometría o autonomía. Physical AI, percepción avanzada, navegación y control inteligente son líneas de investigación. La simulación preparada aún requiere validación dinámica. La fuente privada solo se usa para contrastar el resumen autorizado: no se publica su enlace, CAD, esquemas, parámetros, revisiones, métricas ni capturas. Se mantiene el enlace público a `https://bluemonkeyrobotics.com/` y se omite la vertiente educativa.
- **P009 / LoraRainSensor:** README, protocolo y validación de [la fuente pública](https://github.com/DarioJauregui/lora-rain-sensor) revisados el 30/11/2026. Estados y confirmaciones autenticados; administración cifrada con AES-GCM. OTA es local mediante el Wi-Fi de cada placa, no por LoRa. Las pruebas automáticas verifican software; campo, consumo, enlace y actuador mantienen aceptación física pendiente. No se afirma certificación ni industrialización.
- **P008:** el brief local confirma baliza, detección y avisos sonoros y luminosos. Se refuerza la integración electrónica sin añadir protocolo, alcance, sensores concretos ni garantías de seguridad.
- **P011 / BCI:** el titular y el CV local confirman el TFG RSVP orientado a controlar dispositivos. El resumen se limita a procesamiento de señales, interacción humano-máquina e integración física, sin eficacia clínica ni ensayos con usuarios atribuidos.

## Pendiente del titular

- P011: año del TFG, memoria o referencia autorizada, señales y equipo de adquisición, selección/clasificación RSVP, dispositivo controlado y alcance de las pruebas y resultados.
- P010: fotografías propias autorizadas cuando estén disponibles. Hasta entonces se usa exclusivamente un diagrama funcional; no hay robots de stock ni imágenes generadas.
- Nuevos resultados físicos de Lucy y LoraRainSensor deben acreditarse antes de ampliar las afirmaciones públicas.

La selección destacada tiene seis casos: P010, P003, P001, P009, P002 y P004. El índice mantiene códigos estables P001–P011 y no renumera trabajos ya compartidos. Web y PDF usan la misma fuente; no se añaden filtros ni JavaScript cliente.

## Recursos públicos

| Recurso                                          | Procedencia                                       | Proyecto/uso               | Transformación y privacidad                                                                                                                                                                                                                                  |
| ------------------------------------------------ | ------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `public/og.png`                                  | Composición propia                                | Vista previa social global | Generado localmente con tipografía, paleta y texto aprobados; sin fotografías, logotipos ni datos internos.                                                                                                                                                  |
| `public/favicon.ico`                             | Composición propia                                | Identidad del sitio        | Monograma tipográfico DJ; sin recursos externos.                                                                                                                                                                                                             |
| `public/media/p001-terraldata-platform.webp`     | `Assets/raw/TerralData/PortadaTerralData.png`     | P001                       | Interfaz completa. Pixelado irreversible limitado a nombre e iniciales de sesión, código de servicio, fechas de actualización, indicadores operativos, porcentajes por estación y cifras de demanda. WebP 2485 × 1333 sin metadatos de origen.               |
| `public/media/p001-terraldata-navigation.webp`   | `Assets/raw/TerralData/IndiceTerralData.png`      | P001                       | Navegación lateral completa, sin cifras operativas ni identidad de sesión. Se publica sin pixelado como WebP 360 × 829 y sin metadatos de origen.                                                                                                            |
| `public/media/p001-terraldata-roles.webp`        | `Assets/raw/TerralData/RolesTerralData.png`       | P001                       | Recorte sin pixelado centrado en el selector de rol y las opciones de cuenta. La cabecera con nombre y correo corporativo queda fuera del derivado. WebP 329 × 256 sin metadatos de origen.                                                                  |
| `public/media/p002-live-operations-display.webp` | `Assets/raw/PantallaLiveData.png`                 | P002                       | Display completo con cabecera, gráficos y mapa. Pixelado irreversible limitado a código y valores de servicio, tiempos, demanda, producción y balance, fechas puntuales y números asociados a marcadores del mapa. WebP 1920 × 1021 sin metadatos de origen. |
| `public/media/p003-metro-scenario-studio.webp`   | Repositorio público `project-MetroScenarioStudio` | P003                       | Captura completa ya publicada por el autor en GitHub. El repositorio declara que no contiene datos internos de explotación, credenciales ni ficheros brutos. WebP 2479 × 1336 sin metadatos de origen.                                                       |
| Diagramas y visuales CSS                         | Datos editoriales y fuentes revisadas             | P004, P009, P010 y P011    | Flujos funcionales abstractos; no reconstruyen infraestructura ni la forma física de Lucy.                                                                                                                                                                   |
| Dos PDF en `public/downloads/`                   | Contenido estructurado del sitio                  | Portfolio ES/EN            | Generados automáticamente desde las mismas fuentes y con los derivados saneados.                                                                                                                                                                             |

## Recursos locales omitidos

| Recurso                                                | Motivo                                                                                                                                 |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `Assets/raw/PantallaLiveData.png`                      | El original conserva identificadores y cifras operativas sin ocultar. Solo se publica el derivado completo registrado arriba.          |
| `Assets/raw/TerralData/PortadaTerralData.png`          | El original conserva identidad personal, identificadores y métricas puntuales. Solo se publica el derivado completo registrado arriba. |
| `Assets/raw/TerralData/LiveTrainsTerralData.png`       | Incluye identidad personal, mapa e identificadores operativos; permanece exclusivamente como fuente local.                             |
| `Assets/raw/TerralData/RolesTerralData.png`            | El original conserva nombre y correo corporativo. Solo se publica el recorte registrado arriba.                                        |
| `Assets/raw/MetroScenarioStudio/platform-overview.png` | Copia local de la captura pública del repositorio de origen; solo se versiona el derivado WebP registrado arriba.                      |
| `Assets/Brief_definitivo_portfolio_Dario_Jauregui.pdf` | Documento de trabajo y fuente de verdad; contiene reglas internas de publicación. Nunca se expone.                                     |
| `tmp/` y artefactos de validación                      | Material temporal de renderizado y revisión visual.                                                                                    |

No se publican capturas originales, datos sin sanear, fotografías de stock, imágenes generadas por IA, analítica, cookies ni formularios.
