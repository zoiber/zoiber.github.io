---
id: de-los-silos-a-la-convergencia-de-datos-50-anos-de-it-y-ot
title: "De los silos felices a la convergencia de datos: 50 años de IT y OT"
date: "19-Nov-2026"
author: "Pablo Lucero"
category: "Arquitectura Industrial"
image: "/images/posts/post-024-historia-it-ot/00-portada.jpg"
excerpt: "Silos felices, convergencia de infraestructura y convergencia de datos: las tres eras de la relación entre IT y OT y lo que cada una dejó como herencia en las plantas de hoy."
seoTitle: "De los silos a la convergencia: 50 años de IT y OT"
seoDescription: "Silos felices, convergencia de infraestructura y convergencia de datos: las tres eras de IT y OT y lo que cada una dejó en las plantas de hoy."
---

Para entender por qué IT y OT se entienden tan poco, ayuda mirar hacia atrás. La relación entre ambos mundos pasó por tres eras, y cada una dejó huellas que todavía se ven en cualquier planta: en la red, en los servidores, en los organigramas y, sobre todo, en la forma en que cada equipo piensa.

<figure class="diagrama">
  <img width="763" height="110" src="/images/posts/post-024-historia-it-ot/01-tres-eras-it-ot.svg" alt="Diagrama: silos felices de 1980 a 2000, convergencia de infraestructura de 2000 a 2020 y convergencia de datos desde 2020" />
  <figcaption>Las tres eras de la relación entre IT y OT.</figcaption>
</figure>

Las fechas son aproximadas. Cada empresa, e incluso cada línea dentro de una planta, recorrió estas eras a su propio ritmo.

## Era 1: los silos felices (1980–2000)

OT y IT avanzaban por caminos separados y a nadie le molestaba. En planta, los PLC, los SCADA y los DCS crecían con redes propietarias, hardware dedicado y proveedores especializados. En las oficinas, los mainframes daban paso a los PC, las redes locales y los primeros ERP.

Cada mundo tenía sus reglas, sus proveedores y su gente. El intercambio de información entre ambos era mínimo y, cuando existía, era manual: alguien leía un valor en una pantalla y lo escribía en un papel.

Una característica de esta era sigue vigente: en automatización, el proceso manda sobre el ciclo tecnológico. Las actualizaciones se hacen cuando la planta para, no cuando sale una versión nueva.

¿Por qué "felices"? Porque, en su contexto, el modelo funcionaba. Los sistemas de control eran estables, el riesgo de ciberseguridad era bajo porque casi nada estaba conectado, y cada equipo podía optimizar su mundo sin preocuparse por el otro. El costo de esa felicidad se pagaría después: dos culturas, dos vocabularios y dos conjuntos de proveedores que nunca aprendieron a trabajar juntos.

## Era 2: la convergencia de infraestructura (2000–2020)

OT empezó a adoptar tecnología de IT. No fue una decisión estratégica, fue práctica: Ethernet y TCP/IP eran más baratos y flexibles que las redes propietarias, los servidores Windows eran más fáciles de conseguir que el hardware dedicado, y la virtualización permitía consolidar equipos.

Con la infraestructura compartida llegaron también:

- **La integración vertical:** las órdenes empezaron a bajar del ERP al MES y al control, y los resultados a subir de vuelta (lo veremos en el próximo artículo).
- **El acceso remoto:** el proveedor podía diagnosticar una máquina sin viajar. Cómodo, pero abrió la planta a riesgos nuevos.
- **La ciberseguridad como problema compartido:** si OT usa Windows y Ethernet, OT hereda las vulnerabilidades de Windows y Ethernet.
- **Los historiadores de proceso:** por primera vez, los datos de planta empezaron a guardarse de forma masiva y por años, aunque casi siempre dentro de sistemas cerrados y con licencias costosas.

Un contraste que resume bien esta era: en 2006 se lanzó Amazon Web Services y se publicaron las primeras especificaciones de OPC UA. La nube creció de forma exponencial y transformó IT en pocos años. OPC UA, pensado para estandarizar la comunicación industrial, todavía no termina de adoptarse en muchas plantas. Dos velocidades, un mismo año.

Esa diferencia de velocidad no es pereza. Una plataforma en la nube se actualiza para millones de usuarios en una noche. Un protocolo industrial necesita que fabricantes de PLC, variadores, sensores y software lo implementen, que los integradores lo aprendan y que las plantas reemplacen equipos que duran décadas. El ritmo lo marca el activo más lento.

## Era 3: la convergencia de datos (desde 2020)

Compartir cables y servidores ya no alcanza. Ahora la presión viene por los datos: mantenimiento predictivo, energía, calidad, trazabilidad e IA necesitan información de planta, con contexto y en tiempo casi real.

Los datos que antes vivían encerrados en SCADA, historiadores y PLC, con licencias costosas y exportaciones manuales, ahora tienen que estar disponibles para muchos consumidores. Y los operadores, acostumbrados a la experiencia de su celular, esperan lo mismo de las herramientas de trabajo.

Esta era ya no exige solo infraestructura compartida, sino comprensión compartida: que IT entienda el proceso y que OT entienda la gestión de datos, la seguridad y la escala.

Algunas señales de que una empresa ya está entrando en esta era:

- Aparecen conversaciones sobre arquitecturas de publicación y suscripción, brokers MQTT o espacios de nombres unificados.
- Se habla de modelos de datos y de contexto, no solo de conectar señales.
- Los proyectos ya no son "de IT" o "de OT", sino de equipos mixtos con un dueño de negocio.
- La pregunta deja de ser "¿cómo saco este dato del PLC?" y pasa a ser "¿quién más necesita este dato y con qué significado?".

## Las fuerzas que empujaron cada cambio

Ninguna era terminó por decisión de alguien. Cada transición fue empujada por fuerzas externas:

| Transición | Fuerza principal | Qué cambió |
|---|---|---|
| De silos a infraestructura compartida | Costo y disponibilidad de tecnología estándar | OT adoptó Ethernet, Windows y servidores comerciales |
| Durante la convergencia de infraestructura | Ciberseguridad | IT y OT tuvieron que coordinar redes, parches y accesos |
| De infraestructura a datos | Analítica, IA y presión competitiva | Los datos de planta se volvieron un activo para toda la empresa |

La ciberseguridad fue la primera fuerza que obligó a IT y OT a sentarse en la misma mesa. Los datos son la segunda, y probablemente la más poderosa, porque el valor que prometen no se puede capturar desde un solo lado.

## Lo que cada era dejó como herencia

| Era | Herencia positiva | Herencia problemática |
|---|---|---|
| Silos felices | Sistemas de control muy estables | Equipos y culturas que no se conocen |
| Convergencia de infraestructura | Redes y servidores estándar, integración ERP–MES | Superficie de ataque mayor, acceso remoto mal controlado |
| Convergencia de datos | Analítica e IA con datos de planta | Expectativas altas con datos todavía en silos |

La mayoría de las plantas no vive en una sola era. Es común encontrar una línea nueva con datos en la nube junto a otra que sigue funcionando como en 1995.

## Cómo se ve cada era dentro de una planta

Una forma práctica de reconocer las eras es mirar cómo se resuelve una misma necesidad. Tomemos una pregunta sencilla: "¿cuántas unidades produjo la línea ayer y cuántas fueron rechazadas?".

- **En la era de los silos felices**, el supervisor anota los conteos del contador de la máquina en una hoja al final del turno. Al día siguiente, alguien digita esos números en una planilla o en el sistema administrativo. Si hay una diferencia, nadie puede rastrearla.
- **En la era de la convergencia de infraestructura**, el PLC envía los conteos al SCADA, el historiador los guarda y un reporte los consolida. Pero el reporte vive dentro del sistema de supervisión, solo lo ve quien tiene licencia, y si Calidad quiere cruzarlo con sus registros de rechazo tiene que exportar ambos a un Excel.
- **En la era de la convergencia de datos**, los conteos, los rechazos, la orden de producción y el modelo fabricado están disponibles con el mismo significado para producción, calidad, planificación y mantenimiento. Cada área consume lo que necesita sin pedir una exportación, y la respuesta a la pregunta no depende de quién la haga.

La diferencia entre la segunda y la tercera era no es tecnológica en lo esencial. Los mismos PLC y la misma red pueden servir a ambas. Lo que cambia es cómo se organizan, se nombran y se comparten los datos, y quién se hace responsable de ellos.

## Por qué esta historia importa hoy

Conocer estas eras ayuda a evitar dos errores frecuentes.

El primero es juzgar el presente con los ojos de otra era. Un ingeniero de IT que llega a una planta y ve un PC con Windows XP controlando una máquina puede pensar que es negligencia. Si entiende que esa máquina se instaló en la segunda era y que su ciclo de vida se mide en décadas, la conversación cambia de "esto está mal" a "¿cómo lo protegemos mientras siga funcionando?".

El segundo es querer saltar a la tercera era sin resolver la segunda. Es difícil hablar de IA con datos de planta si la red no está segmentada, si no hay inventario de activos o si cada línea usa una convención de nombres distinta. La convergencia de datos se construye sobre una infraestructura que ya debería estar ordenada.

## Qué toca hacer según la era en que estés

Si tu planta está mayormente en la primera era, el primer paso es conectar y digitalizar lo básico: conteos, estados de máquina y paros, aunque sea con soluciones simples. No tiene sentido pensar en modelos de datos sofisticados si los datos todavía se escriben a mano.

Si está en la segunda era, la prioridad es ordenar: inventario de activos, segmentación de redes, acceso remoto controlado, convenciones de nombres y un historiador confiable. Es el trabajo menos visible y el que más sostiene todo lo que viene después.

Si ya está entrando en la tercera era, el reto es organizacional tanto como técnico: definir quién es dueño de cada dato, cómo se le da contexto y cómo se comparte sin multiplicar integraciones punto a punto. Aquí es donde IT y OT dejan de coordinarse por proyectos y empiezan a trabajar como un solo equipo con responsabilidades claras.

Finalmente, haz el ejercicio con tu planta: ¿en qué era vive cada línea? Esa respuesta explica buena parte de las dificultades que enfrentan hoy tus proyectos de datos, y te ayuda a decidir qué hay que ordenar antes de dar el siguiente paso.


---

**Siguiente lectura:** [Adiós al portapapeles: el nacimiento de la integración vertical](/blog/adios-al-portapapeles-integracion-vertical-erp-mes), el siguiente artículo de la serie IT/OT.
