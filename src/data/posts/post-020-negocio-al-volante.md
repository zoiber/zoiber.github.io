---
id: negocio-al-volante-quien-lidera-iniciativas-datos-operativos
title: "El negocio al volante: quién debe liderar las iniciativas de datos operativos"
date: "11-Nov-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-020-negocio-al-volante/00-portada.jpg"
excerpt: "En los proyectos de datos de planta, Operaciones debe conducir y IT debe poner el vehículo, la seguridad y las herramientas. Por qué ese reparto funciona y cómo aplicarlo."
seoTitle: "El negocio al volante: quién lidera los datos operativos"
seoDescription: "En los proyectos de datos de planta, Operaciones conduce e IT pone el vehículo, la seguridad y las herramientas. Por qué funciona y cómo aplicarlo."
---

Hay una pregunta que se repite en casi todas las empresas que empiezan a trabajar con datos de planta: ¿quién lidera esto, IT u Operaciones? La respuesta corta es que el negocio debe ir al volante. La larga explica por qué tantos proyectos fracasan cuando se invierte ese orden, y qué hay que hacer para que el reparto funcione en la práctica y no solo en una presentación.

## IT lidera bien los datos de finanzas. ¿Por qué no los de planta?

En Recursos Humanos o Finanzas, IT suele liderar los proyectos de datos con éxito. Los procesos están documentados, las reglas son relativamente estables y las excepciones se pueden escribir en una política. Un asiento contable se registra igual en Quito que en Madrid, y el significado de "cuenta por cobrar" no cambia según el turno.

En planta no es así. El conocimiento vive en las personas: por qué la línea 2 arranca más lento los lunes, qué significa realmente esa alarma que "siempre está activa", cuándo un rechazo es culpa del material y cuándo del equipo. Las excepciones no son la excepción, son el día a día. Y quien conoce esas excepciones no está en IT.

Si IT lidera solo un proyecto de datos operativos, construye algo técnicamente correcto que responde preguntas que nadie hizo. El tablero queda bonito y nadie lo abre.

## Tres síntomas de que el volante está en las manos equivocadas

Antes de hablar del reparto correcto, conviene reconocer cuándo algo está mal. Estos síntomas aparecen una y otra vez:

1. **El proyecto se mide por entregables técnicos.** "Conectamos 40 máquinas", "publicamos 12 tableros", "migramos el historiador". Nadie puede decir cuántas horas de parada se evitaron o cuántos rechazos bajaron.
2. **Los usuarios de planta "reciben" la solución.** La conocen en la capacitación final, no en el diseño. Sus comentarios llegan cuando ya no hay presupuesto para cambiar nada.
3. **Las discusiones sobre datos se vuelven discusiones de confianza.** Producción dice que el OEE del tablero "no es real", IT responde que el dato viene directo de la máquina, y nadie tiene autoridad para decidir cuál es la definición correcta.

Si reconoces dos de los tres en tu iniciativa, el problema no es técnico: es de liderazgo.

## El reparto que funciona

<figure class="diagrama">
  <img width="891" height="450" src="/images/posts/post-020-negocio-al-volante/01-reparto-operaciones-it-ot.svg" alt="Diagrama: Operaciones al volante define el problema y valida los datos, IT pone infraestructura, ciberseguridad y herramientas, y OT traduce con PLC, SCADA e historiador" />
  <figcaption>Operaciones conduce, IT pone el vehículo y el camino, y OT traduce entre ambos.</figcaption>
</figure>

**Operaciones conduce** porque es quien sabe a dónde ir: qué problema duele, cuánto vale resolverlo y si el resultado tiene sentido. Un ingeniero de procesos detecta en segundos que un dato está mal escalado, un analista de IT puede tardar semanas en notarlo.

**IT pone el vehículo y el camino**: infraestructura confiable, gestión de identidades, ciberseguridad, herramientas de analítica y la capacidad de pasar de una línea a veinte. Sin eso, la iniciativa se queda en un Excel o en un servidor debajo de un escritorio.

**OT traduce** entre ambos. Sabe de dónde sale cada señal, qué significa `L15.T01A.PV` y qué conexión se puede hacer sin poner en riesgo el control.

## Qué significa "ir al volante" en la práctica

Liderar no es firmar el acta de inicio. Significa:

- **Un dueño de negocio con nombre**, normalmente un jefe de producción, de mantenimiento o de calidad, que responde por el resultado y no solo por el presupuesto.
- **Tiempo real de la gente de planta** asignado al proyecto. Si el ingeniero de procesos participa "cuando puede", el proyecto avanza cuando puede.
- **Criterios de éxito operativos**: menos horas de parada, menos rechazos, menos tiempo para responder un reclamo. No "tablero publicado".
- **Decisiones sobre prioridades** tomadas por Operaciones, con IT diciendo qué es viable y cuánto cuesta.
- **Autoridad sobre las definiciones.** Qué cuenta como paro, cuándo una pieza es rechazo y cuándo retrabajo, cómo se calcula la disponibilidad. Esas definiciones son decisiones de negocio, no de base de datos.

## Una matriz simple para empezar

| Actividad | Operaciones | OT | IT |
|---|---|---|---|
| Definir el problema y el valor | Responsable | Consultado | Consultado |
| Identificar fuentes de datos | Consultado | Responsable | Consultado |
| Conectar y extraer datos | Informado | Responsable | Apoyo |
| Plataforma, seguridad y accesos | Informado | Consultado | Responsable |
| Validar que los datos tienen sentido | Responsable | Apoyo | Informado |
| Adopción y uso diario | Responsable | Apoyo | Apoyo |
| Escalar a otras líneas o plantas | Responsable | Apoyo | Responsable |

Lo que esta tabla evita es el patrón más común de fracaso: IT construye, Operaciones "recibe" y nadie se siente dueño.

## Un ejemplo: reducir paros en una línea de ensamble

Imagina una planta de electrodomésticos que quiere reducir los paros no planificados en su línea de ensamble principal.

**Con IT al volante**, el proyecto suele arrancar por la tecnología: se elige una plataforma, se conectan las máquinas que tienen PLC accesible y se arma un tablero con los paros por estación. A los tres meses, el tablero muestra datos, pero los supervisores siguen anotando los paros en papel porque el sistema no distingue entre "falta de material", "espera de calidad" y "falla de equipo". La causa del paro, que es lo que realmente importa, no está en el PLC: está en la cabeza del operador.

**Con Operaciones al volante**, el proyecto arranca por la pregunta: "¿cuáles son los tres motivos de paro que más minutos nos quitan y qué podemos hacer con cada uno?". El jefe de producción define una lista corta de causas, el ingeniero de procesos decide cómo capturarlas (un botón en la HMI, un código escaneado, una tablet junto a la estación), OT conecta las señales automáticas que sí existen, e IT asegura que todo quede en una plataforma soportada, con accesos controlados y respaldos. A los tres meses, quizás hay menos tableros, pero la reunión diaria de producción ya decide con esos datos.

La tecnología puede ser la misma en ambos casos. Lo que cambia es quién decide qué problema se resuelve primero.

## Cuidado con el extremo opuesto

Que el negocio conduzca no significa que IT sea un proveedor que ejecuta pedidos. Si Operaciones compra una plataforma sin IT, termina con un sistema que nadie puede asegurar, respaldar ni integrar. El volante es de Operaciones, pero el vehículo tiene que pasar la revisión técnica.

Hay otros dos riesgos frecuentes cuando Operaciones toma el control sin acuerdos claros:

- **Soluciones que no escalan.** Lo que funciona en una línea, armado con herramientas improvisadas, no se puede copiar a otras diez sin rehacerlo.
- **Deuda de seguridad.** Equipos conectados sin segmentación, cuentas compartidas, contraseñas por defecto. El ahorro de tiempo inicial se paga después, a veces con una planta detenida.

El objetivo no es cambiar un dueño por otro, sino que cada uno haga lo que mejor sabe hacer.

## Cómo empezar el lunes

Si tu iniciativa de datos todavía no tiene un liderazgo claro, estos cinco pasos ayudan a ordenarla:

1. **Nombra al dueño de negocio.** Una persona de Operaciones con autoridad sobre el proceso afectado. No un comité.
2. **Escribe el problema en una frase y con un número.** "Reducir en 20 % los minutos de paro por falta de material en la línea de ensamble" es mejor que "mejorar la visibilidad de la planta".
3. **Reserva tiempo explícito** de la gente de planta que participará, aunque sea dos horas a la semana, y que sus jefes lo sepan.
4. **Acuerda con IT las reglas del juego desde el inicio:** plataforma, seguridad, respaldos y soporte. Así nadie construye algo que después no se pueda mantener.
5. **Revisa cada mes el indicador operativo**, no el avance técnico. Si el indicador no se mueve, la conversación es sobre el problema, no sobre la herramienta.

## Preguntas que suelen aparecer

**¿Y si en Operaciones nadie tiene tiempo para liderar?**
Es la objeción más común y la más honesta. La respuesta no es que IT asuma el liderazgo por defecto, sino reducir el alcance hasta que alguien de Operaciones pueda hacerse cargo. Un proyecto pequeño con dueño real avanza más que uno grande sin dueño. Si ningún jefe de área puede dedicarle dos horas a la semana, probablemente el problema no es tan prioritario como parecía.

**¿Quién paga?**
Idealmente, el área que recibe el beneficio. Cuando el presupuesto sale de IT, el proyecto tiende a verse como "un proyecto de IT", aunque el problema sea de producción. Cuando sale de Operaciones, el dueño de negocio tiene un incentivo natural para exigir resultados. Una opción intermedia es que IT financie la plataforma común y cada área financie sus casos de uso.

**¿Qué pasa con los datos que usan varias áreas?**
Un mismo dato, como el estado de una máquina, puede servir a producción, mantenimiento y calidad. En ese caso conviene separar dos cosas: quién es dueño de la definición (normalmente el área que mejor conoce el proceso) y quién es dueño de la infraestructura que lo transporta y almacena (IT y OT). Lo importante es que la definición tenga un solo dueño, aunque el dato tenga muchos usuarios.

**¿Dónde queda OT si no lidera ni pone la plataforma?**
OT es el puente que hace posible todo lo demás. Sin OT, Operaciones no sabe qué datos existen y IT no sabe cómo obtenerlos sin poner en riesgo el control. En muchas empresas medianas, OT termina siendo el coordinador técnico del proyecto, mientras Operaciones conserva la decisión sobre qué resolver.

Finalmente, revisa tu iniciativa de datos más importante y pregunta quién es su dueño en Operaciones. Si la respuesta es un nombre de IT, o si nadie responde con seguridad, ya sabes por qué avanza lento.


---

**Siguiente lectura:** [La Raspberry Pi escondida en el gabinete: anatomía de la IT en la sombra](/blog/raspberry-pi-en-el-gabinete-anatomia-it-en-la-sombra), el siguiente artículo de la serie IT/OT.
