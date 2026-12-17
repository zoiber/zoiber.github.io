---
id: raspberry-pi-en-el-gabinete-anatomia-it-en-la-sombra
title: "La Raspberry Pi escondida en el gabinete: anatomía de la IT en la sombra"
date: "13-Nov-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-021-it-en-la-sombra/00-portada.jpg"
excerpt: "Macros, bases en Access, paneles hechos por pasantes y una Raspberry Pi en un tablero eléctrico: qué es la IT en la sombra en planta, por qué nace y cómo tratarla sin destruir su valor."
seoTitle: "La Raspberry Pi en el gabinete: la IT en la sombra"
seoDescription: "Macros, bases en Access y una Raspberry Pi en un tablero eléctrico: qué es la IT en la sombra, por qué nace y cómo tratarla sin destruir su valor."
---

Si recorres con calma cualquier planta, tarde o temprano la encuentras. Una Raspberry Pi pegada con cinta doble faz dentro de un tablero eléctrico. Un PC de escritorio debajo de una mesa de supervisión con un letrero escrito a mano: "NO APAGAR". Un Excel con macros que calcula el plan de producción de la semana y que solo entiende una persona.

Eso es la IT en la sombra: sistemas que la operación construyó por su cuenta, fuera del radar de IT, y que con el tiempo se volvieron críticos sin que nadie lo decidiera.

## Las especies más comunes

<figure class="diagrama">
  <img width="414" height="579" src="/images/posts/post-021-it-en-la-sombra/01-especies-it-sombra.svg" alt="Diagrama: hojas de cálculo con macros, bases en Access, mini PC o Raspberry Pi, tableros de pasantes, scripts y cuentas personales en la nube como formas de IT en la sombra" />
  <figcaption>Las especies más comunes de IT en la sombra en una planta.</figcaption>
</figure>

Todos tienen algo en común: nacieron rápido, resolvieron un problema real y nadie pensó en qué pasaría el día que fallaran.

## Cómo nace una solución sombra: una historia típica

La mayoría sigue un ciclo muy parecido, y conocerlo ayuda a detectarlas a tiempo.

<figure class="diagrama">
  <img width="225" height="668" src="/images/posts/post-021-it-en-la-sombra/02-ciclo-solucion-sombra.svg" alt="Diagrama: de una necesidad urgente y un pedido en cola a una solución improvisada que se vuelve crítica y termina en crisis" />
  <figcaption>El ciclo típico de una solución sombra: de la urgencia a la crisis.</figcaption>
</figure>

Pongamos un caso. Calidad necesita saber cuántas unidades fallan la prueba eléctrica por turno. El banco de pruebas guarda un archivo de texto por unidad en un PC local. Un técnico curioso escribe un script que cada noche copia esos archivos a una carpeta compartida, y una ingeniera arma un Excel que los lee y calcula el porcentaje de rechazo. Al principio solo lo mira Calidad. A los seis meses, el gerente de planta lo pide en la reunión semanal. Al año, se usa para decidir si se libera o no un lote.

Un día cambian la contraseña de la carpeta compartida, el script deja de copiar y nadie se da cuenta durante dos semanas. El reporte sigue mostrando números, pero son los de hace quince días.

Nadie hizo nada mal. Simplemente, algo que nació como herramienta personal se volvió infraestructura crítica sin pasar por ninguna de las protecciones que tiene la infraestructura crítica.

## Nace de una necesidad, no de una rebeldía

Es fácil ver la IT en la sombra como desobediencia. Casi nunca lo es. Un supervisor necesitaba ver los paros de la línea por turno, pidió algo a IT, le dijeron que entraba en la cola del próximo año, y un practicante lo resolvió en dos semanas con lo que tenía a mano.

Visto así, cada solución sombra es un requisito validado: alguien necesitaba algo con tanta urgencia que lo construyó. Para IT, eso es información valiosa sobre dónde está la demanda que no está atendiendo.

Además, en planta no solo existe IT en la sombra. También existe OT en la sombra: equipos que mantenimiento o producción compran e instalan sin pasar por automatización, desde un variador con un módulo Wi-Fi hasta un sistema de monitoreo de energía con su propia nube. Las causas y los riesgos son los mismos.

## El problema no es que exista, sino que nadie la ve

Los riesgos aparecen con el tiempo:

- **Dependencia de una persona.** Cuando quien la hizo se va, nadie sabe cómo funciona.
- **Sin respaldos ni soporte.** Una tarjeta SD dañada puede borrar años de registros.
- **Puerta de entrada para incidentes.** Un equipo sin actualizar, con contraseña por defecto y conectado a la red de planta es un riesgo de ciberseguridad.
- **Datos que no cuadran.** Cada solución tiene su propia versión de la verdad, y en la reunión mensual nadie se pone de acuerdo con las cifras.
- **Fallas silenciosas.** Como en el ejemplo anterior, lo peor no es que algo se caiga, sino que siga mostrando datos viejos o incorrectos sin que nadie lo note.

## Cómo tratarla sin destruir su valor

Prohibirla o desconectarla de un día para otro es el peor camino: la operación pierde algo que usaba, se rompe la confianza y la próxima solución se esconde mejor. Un camino más sano tiene cuatro pasos:

1. **Inventariar sin castigar.** Pregunta qué existe dejando claro que el objetivo es protegerlo, no eliminarlo.
2. **Clasificar por criticidad.** ¿Qué pasa si falla mañana? Si la respuesta es "se para la línea" o "no podemos despachar", es prioridad.
3. **Decidir el destino de cada una.** Algunas se dejan como están, otras se respaldan y documentan, y las críticas se migran a una solución soportada.
4. **Industrializar con quien la creó.** La persona que la construyó conoce el problema mejor que nadie. Inclúyela en el rediseño.

| Criticidad | Acción |
|---|---|
| Baja (comodidad personal) | Dejarla, con recomendaciones básicas |
| Media (la usa un equipo) | Documentar, respaldar, asignar dueño |
| Alta (afecta producción, calidad o despacho) | Migrar a una solución soportada por IT y OT |

## Cómo hacer el inventario sin generar miedo

El inventario es el paso más delicado. Si la gente siente que la están auditando, esconde lo que tiene. Algunas prácticas que ayudan:

- **Preséntalo como una iniciativa de protección**, no de control: "queremos asegurarnos de que lo que ustedes construyeron no se pierda si falla un disco".
- **Empieza por las preguntas, no por los escaneos de red.** Pregunta a los supervisores: "¿qué Excel o programa usan que, si desaparece mañana, les complica el día?".
- **Recorre la planta con alguien de confianza** de cada área. Los letreros de "NO APAGAR" y los cables que salen de un tablero hacia un PC de escritorio aparecen rápido.
- **Reconoce públicamente lo que encuentres.** Si una solución sombra resolvió un problema real, dilo. Eso genera más confianza que cualquier política.
- **Registra lo mínimo para cada caso:** qué hace, quién la creó, quién la usa, dónde corre, qué datos toca y qué pasa si falla.

## Qué ganan IT y OT al hacerlo bien

Tratar la IT en la sombra como síntoma, no como delito, deja beneficios concretos:

- **Un mapa real de necesidades.** Cada solución sombra es un caso de uso probado, con usuarios que ya lo valoran.
- **Prioridades mejor fundamentadas.** Migrar primero lo crítico reduce riesgo y genera resultados visibles.
- **Aliados en la planta.** Las personas que construyen estas soluciones suelen ser las más curiosas y digitales de su área. Son candidatos naturales para liderar iniciativas futuras.
- **Menos sorpresas.** Lo que se conoce se puede respaldar, asegurar y monitorear.

## Qué hacer con cada solución según su destino

Una vez clasificadas, cada solución sombra necesita un plan concreto. Estas son las acciones mínimas para cada caso:

**Si se deja como está:**
- Registrar que existe, quién la usa y para qué.
- Dar recomendaciones básicas: guardar una copia en una carpeta respaldada, no usar cuentas personales en la nube, no compartir contraseñas.

**Si se documenta y respalda:**
- Escribir una página con lo esencial: qué hace, de dónde toma los datos, dónde corre y cómo se reinicia.
- Asignar un dueño en el área y un suplente.
- Incluirla en las rutinas de respaldo de IT u OT.
- Si corre en un equipo conectado a la red de planta, revisar contraseñas, actualizaciones y a qué otros equipos puede llegar.

**Si se migra a una solución soportada:**
- Mantener la solución original funcionando hasta que la nueva esté probada en paralelo.
- Usar la solución sombra como especificación: sus pantallas, cálculos y reportes son el mejor punto de partida para los requisitos.
- Validar con los usuarios que la nueva versión da los mismos resultados antes de apagar la anterior.
- Apagar la original solo cuando nadie la consulte durante un periodo acordado.

Este último punto es clave. Muchas migraciones fallan porque se apaga la solución vieja el mismo día que se publica la nueva, y los usuarios descubren al día siguiente que faltaba un cálculo que nadie documentó.

## Una ficha mínima por solución

Para que el inventario sea útil y no se convierta en una lista olvidada, conviene registrar cada solución con los mismos campos. Esta ficha cabe en una fila de una tabla:

| Campo | Ejemplo |
|---|---|
| Nombre o descripción | Reporte diario de rechazos de prueba eléctrica |
| Qué problema resuelve | Calidad ve el porcentaje de rechazo por turno |
| Quién la creó y quién la mantiene | Técnico de pruebas (creador), ingeniera de calidad (usuaria principal) |
| Dónde corre | Script en el PC del banco de pruebas y Excel en carpeta compartida |
| Qué datos toca | Resultados de prueba por número de serie |
| Quién la usa | Calidad, supervisores y gerencia de planta |
| Qué pasa si falla | No se detecta a tiempo un aumento de rechazos |
| Criticidad y destino | Alta, migrar a solución soportada |

Con esa información, cualquier persona de IT u OT puede entender en dos minutos qué tiene entre manos y qué tan urgente es atenderlo.

## Cómo evitar que aparezcan nuevas soluciones sombra críticas

No se trata de eliminar la creatividad de la planta, sino de darle un camino:

- **Un canal rápido para necesidades pequeñas.** Si cada pedido a IT entra en la misma cola que la migración del ERP, la sombra seguirá creciendo.
- **Herramientas aprobadas para soluciones de área**, con respaldo y seguridad incluidos, donde la gente de planta pueda construir sus propias aplicaciones simples.
- **Una revisión periódica**, por ejemplo cada semestre, para detectar qué soluciones están ganando usuarios y necesitan pasar a otro nivel de soporte.

## Una señal, no un delito

La IT en la sombra es un síntoma de que la operación necesita más de lo que recibe. Bien leída, es la mejor fuente de requisitos que puede tener un equipo de IT u OT, porque ya viene probada por los usuarios.

La próxima vez que encuentres un letrero de "NO APAGAR", no lo apagues ni lo reportes de inmediato. Pregunta quién lo hizo y qué problema resuelve. Ahí empieza la conversación correcta.


---

**Siguiente lectura:** [Por qué una parada de planta puede costar un millón de dólares al día](/blog/por-que-una-parada-de-planta-cuesta-un-millon-al-dia), el siguiente artículo de la serie IT/OT.
