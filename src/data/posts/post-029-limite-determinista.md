---
id: limite-determinista-donde-la-automatizacion-actua-sola
title: "El límite determinista: dónde la automatización actúa sola y dónde no"
date: "29-Nov-2026"
author: "Pablo Lucero"
category: "Inteligencia Artificial"
image: "/images/posts/post-029-limite-determinista/00-portada.jpg"
excerpt: "Misma entrada, misma salida: el criterio que separa lo que la automatización clásica puede hacer sola de lo que requiere juicio humano o IA, y por qué esa frontera define cómo usar la IA en planta."
seoTitle: "El límite determinista: qué automatizar y qué no"
seoDescription: "Misma entrada, misma salida: el criterio que separa lo que la automatización puede hacer sola de lo que requiere juicio humano o IA en planta."
---

La automatización industrial lleva cincuenta años funcionando bajo una regla muy simple: la misma entrada produce siempre la misma salida. Si la presión supera el límite, la válvula se abre. Si la guarda de seguridad está abierta, la prensa no baja. Siempre, sin excepción, sin interpretación.

Esa propiedad se llama determinismo, y es la razón por la que se puede confiar en un PLC para proteger personas y equipos.

## Por qué el determinismo genera confianza

Un sistema determinista se puede probar por completo. Si una lógica de control tiene diez condiciones, se pueden verificar todas sus combinaciones antes de ponerla en marcha. Si algo falla, se puede reproducir el error con las mismas entradas y encontrar la causa. Y un auditor, un ingeniero de seguridad o un operador nuevo pueden leer la lógica y entender exactamente qué va a hacer el sistema en cada caso.

Esa transparencia es la base de normas, certificaciones y procedimientos de seguridad funcional. No se trata de que el PLC sea "inteligente", sino de que es predecible. En las funciones que protegen vidas, la predictibilidad vale más que cualquier otra virtud.

## Del lado determinista

Todo lo que puede describirse como una regla clara vive aquí:

- Enclavamientos y sistemas de seguridad.
- Lazos de control (mantener una temperatura, una velocidad, un nivel).
- Secuencias de arranque, paro y cambio de modelo.
- Validaciones simples: rechazar una pieza si una medición está fuera de tolerancia.

Estas tareas se automatizan por completo y actúan solas. No esperan a nadie, y eso es justamente lo que se busca. Nadie quiere que un enclavamiento "lo piense".

## Más allá del límite

Pero muchas decisiones de planta no caben en una regla:

- ¿Esta vibración es el inicio de una falla o el efecto del nuevo material?
- ¿Por qué aumentaron los rechazos esta semana?
- ¿Conviene adelantar el mantenimiento o terminar la orden?
- ¿Qué secuencia de producción minimiza los cambios de modelo con los pedidos de hoy?

Aquí las entradas son ambiguas, incompletas o cambian con el contexto. Dos expertos pueden llegar a conclusiones distintas con los mismos datos. Durante décadas, este territorio fue exclusivo del juicio humano: el supervisor con experiencia, el ingeniero de procesos, el técnico que "escucha" la máquina.

<figure class="diagrama">
  <img width="849" height="456" src="/images/posts/post-029-limite-determinista/01-limite-determinista.svg" alt="Diagrama: enclavamientos, lazos de control y secuencias del lado determinista, diagnóstico, causa raíz y planificación más allá del límite" />
  <figcaption>El límite determinista: de un lado actúan solos el PLC y las reglas. Del otro, el juicio humano apoyado por IA.</figcaption>
</figure>

## Una prueba rápida para ubicar una tarea

Para saber de qué lado del límite está una decisión, sirven tres preguntas:

1. **¿Se puede escribir como una regla completa?** Si puedes describir todas las condiciones y la acción para cada una, sin "depende", la tarea es determinista.
2. **¿Dos expertos llegarían siempre a la misma conclusión con los mismos datos?** Si la respuesta es no, hay juicio involucrado.
3. **¿Las condiciones cambian con frecuencia?** Materiales nuevos, modelos nuevos, proveedores nuevos. Si la regla tendría que reescribirse cada mes, probablemente no es una buena candidata para lógica fija.

Si las tres respuestas apuntan a "regla", la mejor solución suele ser un PLC, un script o una regla de negocio, no un modelo de IA. Si apuntan a "juicio", la IA puede aportar, pero con un diseño muy distinto.

## Dónde entra la IA

La IA, en especial el aprendizaje automático y los modelos de lenguaje, trabaja precisamente más allá del límite. Es buena reconociendo patrones en datos ambiguos, resumiendo información dispersa y proponiendo hipótesis. Pero hay una diferencia fundamental con un PLC: no es determinista. Un modelo puede dar respuestas distintas ante situaciones parecidas, y puede equivocarse con total seguridad.

Eso define cómo usarla:

| Tipo de tarea | ¿Determinista? | Quién decide | Rol de la IA |
|---|---|---|---|
| Proteger personas y equipos | Sí | El sistema de control | Ninguno |
| Controlar el proceso | Sí | PLC, DCS | Puede sugerir ajustes de parámetros |
| Diagnosticar una falla | No | Técnico o ingeniero | Proponer causas probables con evidencia |
| Analizar la causa de rechazos | No | Calidad o procesos | Encontrar correlaciones en meses de datos |
| Planificar producción | No | Planificación | Proponer escenarios y comparar opciones |

La regla práctica: la IA no debe cruzar hacia el lado determinista sin salvaguardas. Puede aconsejar sobre un ajuste, pero el límite de seguridad lo sigue defendiendo el control clásico. Y cuando la IA actúa, lo hace dentro de rangos definidos por personas y con la posibilidad de revertir.

## Un ejemplo: rechazos en la prueba de hermeticidad

Imagina una línea de refrigeradores donde cada unidad pasa por una prueba de hermeticidad del circuito de refrigeración. La decisión de aprobar o rechazar una unidad es determinista: si la caída de presión supera el umbral, la unidad se rechaza. Esa regla vive en el banco de pruebas y no debería cambiar porque un modelo opine distinto.

Pero ahora la tasa de rechazos sube durante una semana. Aquí empieza el territorio del juicio. ¿Es un lote de tubería de un proveedor nuevo? ¿Una soldadora que perdió calibración? ¿Un cambio de operador en el turno de la noche? ¿Una deriva del propio banco de pruebas? Los datos para responder están repartidos entre el MES, el historiador, los registros de mantenimiento y los de recepción de materiales.

Un modelo de IA puede revisar esos datos en minutos y proponer: "los rechazos se concentran en unidades soldadas en la estación 4 después del cambio de electrodo del martes". Esa es una hipótesis valiosa, pero sigue siendo una hipótesis. El ingeniero de procesos la verifica, decide la acción y la ejecuta. La IA acelera el diagnóstico, no reemplaza la regla de aprobación ni la decisión sobre el proceso.

## Salvaguardas mínimas cuando la IA se acerca al control

Hay casos en los que tiene sentido que un modelo proponga, o incluso ajuste, parámetros del proceso: optimizar el consumo de energía de un horno, ajustar la velocidad de una línea según la demanda o afinar un parámetro de soldadura. En esos casos, el diseño debe incluir salvaguardas que mantengan el lado determinista intacto:

- **Rangos fijos definidos por ingeniería.** El modelo solo puede proponer valores dentro de límites que viven en el PLC, no en el modelo. Si propone algo fuera de rango, el control lo rechaza.
- **Enclavamientos que el modelo no puede tocar.** Las funciones de seguridad quedan fuera de su alcance por diseño, no por configuración.
- **Aprobación humana al inicio.** Durante las primeras semanas o meses, cada recomendación la revisa y aplica una persona.
- **Registro de cada recomendación y su resultado**, para saber cuándo acertó, cuándo se equivocó y por qué.
- **Un interruptor claro.** El operador o el supervisor debe poder desactivar las recomendaciones y volver al modo normal en cualquier momento.
- **Criterios de salida.** Condiciones bajo las cuales el sistema deja de recomendar automáticamente, por ejemplo cuando cambia el producto, el material o la configuración de la línea.

## Qué cambia para cada rol

El límite determinista no es solo un concepto técnico. Cambia la forma en que cada rol trabaja con la IA:

| Rol | Lo que no cambia | Lo que sí cambia |
|---|---|---|
| Ingeniero de automatización | Sigue siendo responsable de la lógica de control y de la seguridad | Define los rangos y las interfaces por donde la IA puede proponer |
| Ingeniero de procesos | Sigue tomando las decisiones sobre el proceso | Recibe hipótesis más rápido y con más datos |
| Operador | Sigue operando la máquina con las mismas protecciones | Recibe recomendaciones que debe saber cuándo aceptar y cuándo no |
| Gerencia | Sigue decidiendo cuánto riesgo es aceptable | Debe aprobar dónde la IA puede actuar y con qué controles |

## Errores frecuentes al cruzar el límite

- **Usar IA donde basta una regla.** Un modelo para detectar que una temperatura superó un valor fijo agrega complejidad, costo e incertidumbre sin beneficio.
- **Dejar que la IA escriba directamente en el control** sin límites definidos, sin aprobación y sin forma de revertir.
- **Confiar en una respuesta porque suena segura.** Los modelos de lenguaje pueden redactar una explicación convincente de una causa que no existe. Toda recomendación debe venir con la evidencia que la respalda.
- **Eliminar al experto del ciclo demasiado pronto.** Mientras no haya historial suficiente de aciertos y errores del modelo, la decisión final debe seguir en manos de una persona que entienda el proceso.

## Un límite que se mueve con cuidado

Con el tiempo, algunas decisiones que hoy requieren juicio pueden volverse más automáticas, a medida que se acumulan datos y confianza en un modelo. Ese avance es gradual: primero la IA aconseja, después actúa con aprobación y solo en casos muy acotados actúa sola. Lo veremos con detalle en el próximo artículo.

Ese recorrido no lo define la tecnología, sino la evidencia. Un modelo gana autonomía cuando su historial demuestra que acierta en las condiciones en que se usa, cuando sus errores son detectables y reversibles, y cuando las personas que trabajan con él entienden sus límites. Saltarse etapas porque el modelo "parece funcionar" en una demostración es la forma más rápida de perder la confianza de la planta.

Lo que no cambia es el principio: cuanto más grave sea la consecuencia de un error, más determinista debe ser quien decide.

Finalmente, toma un caso de uso de IA que estés evaluando y ubícalo en esta frontera. Si está del lado determinista, probablemente no necesitas IA, sino una buena regla. Si está más allá, define desde el inicio quién toma la decisión final y cómo se revierte si el modelo se equivoca.

---

**Siguiente lectura:** [Convergencia IT/OT: por qué la transformación digital se decide entre dos culturas](/blog/convergencia-it-ot-transformacion-digital-dos-culturas), donde reúno las palancas para cerrar la brecha entre IT y OT.
