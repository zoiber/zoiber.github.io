---
id: primero-no-explotar-como-evalua-ot-una-tecnologia-nueva
title: ""Primero, no explotar": cómo evalúa OT una tecnología nueva"
date: "29-Oct-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-016-primero-no-explotar/00-portada.jpg"
excerpt: "Lo hecho a medida, la seguridad primero y los ciclos de vida largos: tres rasgos que explican por qué Operaciones juzga la tecnología por lo que podría salir mal."
seoDescription: "Lo hecho a medida, la seguridad primero y los ciclos de vida largos: tres rasgos que explican por qué OT juzga la tecnología por lo que podría salir mal."
---

Si alguna vez presentaste una solución brillante en planta y la primera pregunta fue "¿y qué pasa si se cae?", ya conociste la manera en que Operaciones u OT evalúa la tecnología. No juzga por lo que promete, sino por lo que podría salir mal. Para alguien que viene de IT, donde la conversación suele empezar por los beneficios, esto puede sentirse como resistencia al cambio. No lo es. Es un filtro que existe por buenas razones, y entenderlo es la forma más rápida de que tus propuestas avancen.

Hay tres rasgos que explican esa mirada.

## Rasgo 1: lo hecho a medida manda

Cada planta tiene sus peculiaridades: configuraciones únicas de equipos, procesos propios y modificaciones hechas hace décadas que nadie documentó, pero que todos conocen. Lo que funciona en una instalación rara vez se traslada tal cual a otra, aun dentro de la misma empresa.

Algunos ejemplos típicos: una línea que se alargó para agregar una estación de prueba que no estaba en el diseño original, una prensa a la que se le cambió el control hace diez años y que conserva parte de la lógica antigua, un horno con un ajuste manual que el turno de la noche hace "porque así sale mejor la pintura". Nada de eso aparece en los planos, pero todo eso afecta cómo se comporta la planta.

Para alguien de IT, acostumbrado a estandarizar, esto parece desorden. Para Operaciones es la acumulación de años de ajustes que hacen que esa línea, con esa gente y esas máquinas, produzca bien. Por eso desconfía de las soluciones que llegan "listas para usar" desde otra planta o desde el catálogo de un proveedor: sabe que su realidad tiene detalles que esa solución no conoce.

## Rasgo 2: la innovación importa, pero viene después de "no explotar"

En manufactura, la seguridad y la fiabilidad no se negocian. Como las consecuencias de un error pueden ser fatales, el cambio se trata con más precaución que en cualquier oficina.

Esto no significa que Operaciones no quiera innovar. Las plantas viven de mejorar: reducir desperdicio, subir la productividad, mejorar la calidad. Pero la innovación tiene que pasar primero una prueba: demostrar que no pone en riesgo a las personas, a los equipos ni a la producción. Solo después se discute el beneficio.

Detrás de esta prudencia suele haber historias concretas: el accidente que obligó a rediseñar un procedimiento, la actualización que paró una línea un fin de semana completo, el proveedor que prometió una instalación de un día y se quedó una semana. Cada planta tiene su memoria de incidentes, y esa memoria pesa en cada decisión nueva.

## Rasgo 3: los ciclos de vida largos son la norma

Los equipos funcionan veinte, treinta y hasta cincuenta años. Hay plantas que hacen una parada mayor cada cinco a diez años. El software que IT considera obsoleto sigue controlando líneas porque funciona, está probado y reemplazarlo implica arriesgar un proceso estable desde hace décadas.

Y sí, todavía hay Windows XP en muchas plantas, aunque [Microsoft terminó su soporte extendido en abril de 2014](https://learn.microsoft.com/en-us/lifecycle/products/windows-xp). Esas PC suelen estar ahí porque el software de una máquina o de un banco de pruebas solo corre en ese sistema operativo, y reemplazarlo exige cambiar también el software, a veces el hardware de control y, en ocasiones, renegociar con un proveedor que ya no existe.

Para IT esto es un riesgo de seguridad evidente, y tiene razón. Para Operaciones es un equipo que funciona y cuyo reemplazo puede costar más que la máquina. La salida no es ignorar el riesgo ni forzar el reemplazo de un día para otro, sino gestionarlo: aislar esos equipos en la red, controlar quién y cómo accede a ellos, tener respaldos probados de su configuración y planificar su reemplazo junto con el ciclo de vida de la máquina.

## El filtro por el que pasa tu propuesta

<figure class="diagrama">
  <img width="636" height="617" src="/images/posts/post-016-primero-no-explotar/01-filtro-propuesta.svg" alt="Diagrama de decisión: seguridad, producción, adaptación a la planta y ventana de mantenimiento antes de un piloto controlado" />
  <figcaption>El filtro por el que pasa una propuesta de tecnología nueva en planta.</figcaption>
</figure>

Este filtro casi nunca está escrito, pero casi siempre se aplica. Y se aplica en ese orden: no importa cuánto ahorro prometa una propuesta si no responde antes la pregunta de seguridad. Por eso las presentaciones que empiezan con el retorno de inversión suelen recibir preguntas incómodas en la segunda diapositiva.

## Las preguntas que te van a hacer

Si vas a presentar algo en planta, prepárate para responder, como mínimo:

- ¿Qué pasa si el sistema se cae en medio de un turno? ¿La línea sigue o se detiene?
- ¿Tu solución escribe algo en los PLC o solo lee?
- ¿Quién la mantiene a las tres de la mañana de un sábado?
- ¿Qué hay que instalar en los equipos de la línea, y en cuánto tiempo?
- ¿Qué pasa con la red de planta? ¿Agrega tráfico a los equipos de control?
- ¿Se probó en una planta parecida a esta? ¿Con qué resultados?
- ¿Cómo volvemos a la situación actual si no funciona?
- ¿Cuánto tiempo de los operadores, técnicos o ingenieros va a requerir?

Ninguna de estas preguntas es un ataque. Son la versión práctica de "primero, no explotar".

## Cómo preparar una propuesta que pase el filtro

- **Empieza por el riesgo, no por el beneficio.** Explica qué pasa si falla, cómo se detecta y cómo se vuelve atrás.
- **Separa observar de controlar.** Una solución que solo lee datos genera mucha menos resistencia que una que escribe en el PLC. Si tu solución necesita escribir, propón empezar en modo lectura y dejar la escritura para una segunda fase, cuando ya haya confianza.
- **Demuestra que entiendes esta planta.** Visita la línea, pregunta por las modificaciones locales y muestra cómo tu solución convive con ellas.
- **Respeta el calendario de la planta.** Pregunta por las ventanas de mantenimiento antes de prometer una fecha.
- **Ofrece un piloto acotado y reversible**, con criterios de éxito definidos con Operaciones.
- **Nombra al dueño.** Di quién va a dar soporte, en qué horario y con qué tiempos de respuesta. Una solución sin dueño claro es un riesgo, y Operaciones lo sabe.

Una estructura sencilla para la presentación: primero el problema de la planta en sus propios términos, después qué puede salir mal y cómo se controla, después el piloto, acotado y con criterio de salida, y al final el beneficio esperado. El orden importa.

## Cómo diseñar un piloto que genere confianza

Un buen piloto en planta tiene algunas características que lo distinguen de una demostración comercial:

- **Empieza en modo sombra.** La solución corre en paralelo, genera sus resultados, pero las decisiones las siguen tomando las personas como siempre. Así se compara sin arriesgar nada.
- **Tiene un alcance pequeño y claro.** Una máquina, una línea, un turno. No toda la planta.
- **Define antes qué significa "funcionó".** Un número concreto, acordado con Operaciones: menos paros, detección anticipada de fallas, menos tiempo de diagnóstico.
- **Tiene una fecha de evaluación.** Al final se decide si se escala, se ajusta o se abandona. Un piloto eterno no genera confianza, genera desgaste.
- **Involucra a quienes lo van a usar.** Si los operadores y técnicos participan desde el inicio, la adopción posterior es mucho más fácil.

## El otro lado de la moneda

El contraste es claro: IT funciona con tres rasgos opuestos y igual de legítimos. Estandariza a escala, porque soporta decenas de sitios y cientos de usuarios con equipos pequeños. Entrega rápido y falla de forma segura, con pruebas automatizadas, reversión y escaneo como límites. Y construye para cambiar, con pilas tecnológicas que se renuevan cada pocos años.

Ninguno de los dos está equivocado: son tensiones legítimas entre lo hecho a medida y lo estándar, entre la seguridad y la velocidad, entre décadas y años. Las mejores soluciones industriales toman algo de cada lado: estandarizan lo que se puede (la seguridad, la infraestructura, el modelo de datos) y dejan espacio para lo que varía en cada planta (las pantallas, los procedimientos locales, los ajustes del proceso).

## Si eres proveedor o integrador

Todo lo anterior aplica con más fuerza cuando la propuesta viene de afuera. Un proveedor llega sin historial con esa planta y, muchas veces, con una demostración preparada en condiciones ideales. Operaciones lo sabe. Lo que más ayuda en ese caso es mostrar referencias en plantas parecidas, con nombres de contacto que la planta pueda llamar, ser explícito sobre lo que la solución no hace, y proponer desde el inicio cómo se va a transferir el conocimiento al equipo interno, para que la planta no quede dependiendo de una sola persona externa. Un proveedor que pregunta más de lo que presenta en la primera visita suele generar más confianza que uno que llega con la solución ya decidida.

## La confianza se construye por acumulación

Hay algo que no se resuelve con una buena presentación: la confianza. Operaciones confía en quien ya demostró que entiende la planta y que cumple lo que promete. Por eso los primeros proyectos de un equipo nuevo, sea de IT o de un proveedor, deberían ser pequeños, de bajo riesgo y bien ejecutados. Cada entrega cumplida hace más fácil la siguiente, y después de dos o tres proyectos bien hechos, el filtro sigue existiendo, pero las preguntas se vuelven conversaciones entre colegas.

Finalmente, si vienes de IT, reescribe tu próxima propuesta empezando por la sección "qué puede salir mal y cómo lo controlamos". Verás cómo cambia la conversación.


---

**Siguiente lectura:** [Quién es quién en una planta: guía de roles para gente de IT](/blog/quien-es-quien-en-una-planta-guia-de-roles-para-it), el siguiente artículo de la serie IT/OT.
