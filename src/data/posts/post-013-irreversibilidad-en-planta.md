---
id: it-revierte-un-despliegue-operaciones-no-revierte-un-lote
title: "IT puede revertir un despliegue; Operaciones no puede revertir un lote que se está produciendo"
date: "20-Oct-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-013-irreversibilidad-en-planta/00-portada.jpg"
excerpt: "IT está diseñada para el cambio y Operaciones para la estabilidad. No son personalidades opuestas: son respuestas racionales a restricciones distintas."
seoTitle: "IT revierte despliegues; Operaciones no revierte lotes"
---

En IT, un despliegue que sale mal tiene remedio: se revierte la versión, se restaura una copia de seguridad. Doloroso, pero reversible. En una planta, el lote que se está produciendo no tiene botón de deshacer. Si la temperatura del horno se salió de rango, si la receta cargó mal o si una prensa estampó doscientas piezas fuera de tolerancia, ese material ya está transformado. Se reprocesa, se desecha o, en el peor caso, llega al cliente.

Esa diferencia explica gran parte de la fricción entre IT y Operaciones, y casi nunca se dice en voz alta. En este artículo vemos por qué existe, por qué ninguno de los dos lados está equivocado y qué prácticas permiten ganar agilidad en planta sin jugar con el lote.

## Dos mundos, dos lógicas

Dicho en corto: IT está diseñada para el cambio y optimiza la agilidad, la mejora iterativa y el despliegue rápido. Parchea mensualmente, hace pruebas A/B, gestiona infraestructura como código y celebra un 99,9 % de disponibilidad. Operaciones está construida para la estabilidad y mide el tiempo de actividad en dinero perdido por minuto. Hay plantas donde una parada no planificada cuesta millones, y servicios como el agua donde el "tiempo de inactividad aceptable" simplemente no existe.

<figure class="diagrama">
  <img width="874" height="545" src="/images/posts/post-013-irreversibilidad-en-planta/01-cambio-reversible-vs-irreversible.svg" alt="Diagrama: en IT un despliegue fallido se revierte y se itera, en Operaciones un cambio fallido deja material ya transformado" />
  <figcaption>En IT un cambio fallido se revierte. En Operaciones, el material ya está transformado.</figcaption>
</figure>

Vale la pena detenerse en ese 99,9 %. En IT es una buena cifra: significa algo más de ocho horas de caída al año. En una línea de producción que trabaja tres turnos, ocho horas de parada no planificada pueden ser cientos o miles de unidades que no se fabrican, entregas atrasadas y horas extra para recuperar. Lo que para un lado es excelencia, para el otro es un problema serio.

## Qué significa "irreversible" en distintas industrias

La irreversibilidad toma formas distintas según el tipo de planta:

- **En un proceso químico o alimenticio**, un lote con la temperatura o la dosificación fuera de rango puede perderse completo. No hay forma de "desmezclar".
- **En manufactura con procesos térmicos**, como el curado de pintura o el esmaltado, una pieza que pasó por el horno con el perfil equivocado queda con defectos de adherencia o de acabado que solo se corrigen con retrabajo costoso, si es que se pueden corregir.
- **En estampado y conformado**, una prensa que trabaja con el troquel desalineado produce piezas fuera de tolerancia a un ritmo de varias por minuto. Cuando alguien lo nota, ya hay un contenedor lleno.
- **En ensamble**, un error en la carga de un programa de prueba puede aprobar unidades defectuosas que salen al mercado. El costo aparece meses después, en garantías y reputación.
- **En infraestructura crítica**, como el agua o la energía, el "lote" es el servicio a la población. Un mal cambio puede dejar a miles de personas sin servicio.

En todos los casos, el patrón es el mismo: el error se materializa en el mundo físico y no se borra con un comando.

## No es un tema de cultura

Es tentador leer esto como un choque de culturas: IT "innovadora" contra Operaciones "resistente". Pero no se trata de diferencias de personalidad, sino de respuestas racionales a restricciones distintas.

Un ingeniero de planta que se niega a actualizar el software del controlador a mitad de una campaña no es un dinosaurio. Sabe que, si algo falla, no lo pagará un usuario molesto, sino un lote completo, una línea parada o, en ciertos procesos, la seguridad de alguien. Por eso los cambios se planifican para las paradas, se validan antes y se ejecutan con cuidado.

Y el profesional de IT que insiste en parchear tampoco es imprudente. Sabe que un sistema sin actualizar es una puerta abierta, y que un ataque puede detener la planta tanto como un mal cambio. El ransomware no distingue entre la PC de la oficina y la estación de ingeniería de la línea.

El conflicto aparece cuando cada lado aplica su lógica al territorio del otro sin preguntar: IT empuja una actualización automática a un equipo que controla producción, u Operaciones bloquea cualquier cambio en un servidor que necesita parches de seguridad urgentes. Ambos tienen razón en su marco y se equivocan al ignorar el del otro.

Esta tensión, y las palancas para convertirla en colaboración, las desarrollé en [Convergencia IT/OT: por qué la transformación digital se decide entre dos culturas](/blog/convergencia-it-ot-transformacion-digital-dos-culturas).

## No todos los cambios son iguales

Una herramienta muy útil para bajar la tensión es clasificar los cambios según qué tan cerca están del proceso físico:

| Tipo de cambio | Ejemplos | Riesgo para el lote | Cómo gestionarlo |
|---|---|---|---|
| Observa | Un tablero nuevo, un reporte, un modelo analítico que solo lee datos | Muy bajo | Ciclo ágil, como en IT |
| Asiste | Alertas a operadores, recomendaciones, procedimientos digitales | Bajo a medio | Pruebas con usuarios, despliegue gradual |
| Ajusta | Cambios de parámetros, recetas o puntos de consigna | Medio a alto | Validación, aprobación de procesos, ventana definida |
| Controla | Lógica del PLC, enclavamientos, programas de prueba | Alto | Gestión formal de cambios, pruebas fuera de línea, parada programada |

Con esta clasificación, la conversación cambia. Ya no se discute "IT quiere ir rápido y planta quiere ir lento", sino "este cambio es de tipo observa, entonces podemos iterar cada semana" o "este cambio toca control, entonces se hace en la parada con su plan de reversión".

## Lo que sí se puede hacer

Reconocer la irreversibilidad no significa renunciar a la agilidad en planta. Significa trasladar la experimentación a donde sí es reversible:

- **Separar lo que toca el proceso de lo que solo lo observa.** Un tablero, un historiador o un modelo analítico pueden iterar rápido, la lógica de control, no.
- **Ensayar fuera del lote:** simuladores, entornos de prueba, líneas piloto, cambios de modelo programados. Una copia del proyecto del SCADA en un servidor de pruebas permite validar pantallas y lógica sin tocar producción.
- **Alinear los cambios con las ventanas de mantenimiento**, en lugar de pelear contra ellas. Un calendario común de cambios, visible para IT y para planta, evita sorpresas.
- **Diseñar la reversión antes del cambio:** respaldo de la receta, del programa del PLC y criterio claro de vuelta atrás. La pregunta "¿cómo regresamos al estado anterior si esto sale mal?" debe tener respuesta antes de empezar.
- **Empezar con producción controlada.** Después de un cambio relevante, las primeras piezas se inspeccionan con más rigor. Si algo está mal, se detecta en la pieza cinco y no en la quinientos.

## Un plan de reversión mínimo

Para cualquier cambio de tipo "ajusta" o "controla", vale la pena exigir un plan de reversión escrito antes de empezar. No hace falta un documento largo, basta con responder siete preguntas:

1. **¿Qué se cambia exactamente?** Programa, receta, parámetro, servidor o aplicación, con su versión actual y la nueva.
2. **¿Dónde está el respaldo del estado actual?** Y quién verificó que se puede restaurar.
3. **¿Cuál es el criterio para declarar que el cambio falló?** Un valor de proceso, un resultado de prueba, un tiempo máximo sin producir.
4. **¿Cuánto tarda volver atrás?** Si la reversión toma más que la ventana disponible, el plan no sirve.
5. **¿Quién decide revertir?** Una sola persona con autoridad, presente durante el cambio.
6. **¿Qué pasa con lo producido durante la prueba?** Si se segrega, se inspecciona al cien por ciento o se libera normalmente.
7. **¿A quién se avisa?** Producción, calidad, mantenimiento y, si aplica, IT.

Con esas respuestas, la discusión deja de ser "confío o no confío en este cambio" y pasa a ser "sabemos qué hacer si sale mal". Esa diferencia baja mucho la resistencia.

## Lo que cada lado puede aprender del otro

**Lo que OT puede tomar de IT:** control de versiones para los programas de PLC y los proyectos de SCADA, respaldos automáticos, entornos de prueba, documentación de cada cambio. Muchas prácticas de IT reducen precisamente el riesgo que preocupa a Operaciones.

**Lo que IT puede tomar de Operaciones:** la disciplina de pensar en las consecuencias físicas antes de actuar, la planificación alrededor de ventanas y el respeto por los procedimientos de seguridad. Un equipo de IT que entiende por qué existe la gestión de cambios en planta se gana la confianza mucho más rápido.

## Un caso que se repite

Un equipo de IT programa, con buena intención, la actualización de antivirus y sistema operativo de todas las PC de la planta para un domingo en la madrugada. Una de esas PC es la estación que carga los programas de prueba en un banco de ensamble. El lunes, la aplicación del banco no arranca por una incompatibilidad con la actualización. La línea pierde el primer turno mientras alguien descubre la causa y busca cómo revertir.

Nadie actuó mal según su propia lógica. Lo que faltó fue un inventario compartido que dijera qué equipos tocan producción y una regla acordada sobre cómo se actualizan. Ese tipo de acuerdo es exactamente lo que construye la colaboración entre IT y OT.

La solución tampoco es dejar esas PC sin actualizar para siempre. Es acordar un procedimiento: las PC que tocan producción se identifican y se excluyen de las actualizaciones automáticas, los parches se prueban primero en un equipo de referencia, se aplican en la ventana de mantenimiento con alguien de OT presente y, mientras tanto, se compensan con controles de red. Así se cuidan la seguridad y la producción a la vez.

La próxima vez que un cambio "simple" de IT encuentre resistencia en planta, pregunta qué pasa con el lote si sale mal. La respuesta suele explicar toda la conversación.


---

**Siguiente lectura:** [Procesos, manufactura e infraestructura crítica](/blog/industria-de-procesos-manufactura-infraestructura-critica), el siguiente artículo de la serie IT/OT.
