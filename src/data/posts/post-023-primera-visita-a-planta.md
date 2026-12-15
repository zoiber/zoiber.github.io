---
id: guia-primera-visita-a-planta-si-vienes-de-it
title: "Guía para tu primera visita a planta si vienes de IT"
date: "17-Nov-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-023-primera-visita-a-planta/00-portada.jpg"
excerpt: "Qué preparar, qué observar, qué preguntar y qué frases evitar en tu primera visita a una planta industrial si trabajas en IT."
---

La herramienta más poderosa para trabajar entre IT y OT no es un software ni un estándar: es la curiosidad. Y la forma más directa de ejercerla es ir a la planta. No a la sala de reuniones del edificio administrativo, sino al piso, donde se fabrica el producto.

Si vienes de IT y nunca lo has hecho, esta guía te ayudará a aprovechar la visita.

## Por qué vale la pena ir

Puede parecer obvio, pero en muchas empresas hay personas de IT que llevan años dando soporte a sistemas de planta sin haber pisado nunca la línea. Conocen el ERP, el servidor del MES y la red, pero no saben cómo se ve el producto que esos sistemas ayudan a fabricar.

Una visita cambia tres cosas:

- **El contexto de los requisitos.** "La pantalla tiene que cargar rápido" significa otra cosa cuando ves a un operador esperando con una pieza en la mano.
- **La empatía con los usuarios.** Es difícil seguir pensando que Operaciones "se resiste al cambio" después de ver el ritmo, el ruido y la presión de un turno.
- **La relación.** Cuando IT tiene cara y nombre en la planta, los problemas se conversan antes de convertirse en tickets urgentes.

## Antes de ir

- **Pide un acompañante de planta**, idealmente alguien de OT, mantenimiento o ingeniería de procesos. Ir solo es inseguro y poco útil.
- **Haz la inducción de seguridad.** Te dirán por dónde caminar, qué zonas no pisar y qué hacer ante una alarma. Tómala en serio: en planta, la seguridad de las personas va primero.
- **Usa el equipo de protección personal (EPP)** que te indiquen: zapatos de seguridad, casco, gafas, protección auditiva. Si no tienes zapatos de seguridad, pídelos con anticipación.
- **Elige bien el horario.** Ver el cambio de turno o un cambio de modelo enseña mucho. Evita los días de cierre de mes o de auditoría, cuando nadie tiene tiempo.
- **Define un objetivo.** "Conocer la planta" está bien para la primera vez, pero es mejor llegar con una pregunta concreta: cómo se registran los paros, cómo se usa una aplicación que soportas o qué dispositivos se conectan a la red en una línea.
- **Revisa lo que ya sabes.** Mira los diagramas de red, la lista de sistemas de esa línea y los tickets recientes. Llegarás con mejores preguntas.

## Durante la visita: qué observar

<figure class="diagrama">
  <img width="1018" height="258" src="/images/posts/post-023-primera-visita-a-planta/01-flujo-visita-planta.svg" alt="Diagrama: recibo de materiales, proceso y ensamble, pruebas y calidad, empaque y despacho, con una pregunta para observar en cada etapa" />
  <figcaption>Qué observar en cada etapa del flujo de material.</figcaption>
</figure>

Sigue el flujo del material de principio a fin y fíjate en:

- **El papel que todavía circula.** Hojas de verificación, tarjetas en las máquinas, pizarras con los indicadores del turno. Cada papel es un dato que hoy no está en ningún sistema.
- **Las pantallas.** HMI, PC de supervisión, tablets. ¿Se ven con luz fuerte? ¿Se usan con guantes? ¿Cuántos clics hacen falta para registrar un paro?
- **Los atajos.** Cinta adhesiva sobre un sensor, un Excel abierto en un PC viejo, un cuaderno junto a una máquina. Son las soluciones que la gente inventó porque el sistema oficial no alcanzaba.
- **El hardware antiguo.** Sí, puede que veas Windows XP o Windows 7. Antes de juzgar, pregunta qué controla.
- **Las condiciones físicas.** Polvo, vibración, calor, ruido, humedad. Todo eso afecta al hardware y al Wi-Fi que IT planea instalar.
- **Los tiempos.** Cuánto dura un ciclo, cuánto tarda un cambio de modelo, cuánto espera un operador a que algo cargue. En planta, los segundos se multiplican por miles de unidades.

## Una visita de una mañana, paso a paso

Si tienes medio día, esta secuencia funciona bien:

| Momento | Qué hacer | Para qué |
|---|---|---|
| Primeros 30 minutos | Inducción de seguridad y conversación con tu acompañante | Entender las reglas y el contexto de la línea |
| Cambio de turno | Observar la entrega de turno entre supervisores | Ver qué información pasa de un turno a otro y cómo |
| Recorrido del flujo | Caminar del recibo de material al despacho | Entender la secuencia y dónde se generan los datos |
| Puesto de un operador | Quedarte 20 a 30 minutos en una estación | Ver el trabajo real, no el descrito en un procedimiento |
| Sala de control o supervisión | Ver las pantallas de SCADA o los tableros | Entender qué se monitorea y qué se ignora |
| Cierre | Conversación corta con el acompañante | Confirmar lo que entendiste y acordar el siguiente paso |

## Qué preguntar

- "¿Qué es lo que más tiempo te quita en el turno?"
- "¿Qué información necesitas y no tienes cuando ocurre un problema?"
- "¿Qué pasa si este equipo se apaga?"
- "¿Hay algo que hagan a mano y que debería estar en un sistema?"
- "¿Cuándo son las paradas de mantenimiento?"
- "¿Quién te ayuda cuando algo del sistema falla en la noche?"

Escucha más de lo que hablas. Toma notas. Las mejores respuestas suelen llegar en la tercera o cuarta pregunta, cuando la persona ya confía en que no vienes a imponer nada.

## Qué no decir

| Frase que conviene evitar | Por qué | Alternativa |
|---|---|---|
| "¿Por qué no lo reinician?" | Reiniciar puede parar la línea o dañar un producto | "¿Qué pasaría si se reiniciara?" |
| "Esto se arregla con una app" | Minimiza un problema que no conoces | "Cuéntame cómo lo resuelven hoy" |
| "Ese sistema está obsoleto" | Puede llevar 20 años funcionando sin fallar | "¿Qué tan difícil sería reemplazarlo?" |
| "Eso es tema de OT" | Cierra la conversación | "¿Cómo podemos trabajar juntos en esto?" |

## Qué no hacer

Además de las frases, hay acciones que conviene evitar en la primera visita:

- **No toques nada** sin que te lo indiquen: ni botones, ni teclados, ni cables. Un clic en la pantalla equivocada puede detener una máquina.
- **No conectes tu laptop ni una memoria USB** a ningún equipo de la planta.
- **No tomes fotos sin permiso.** Algunas áreas tienen restricciones por confidencialidad del proceso o por seguridad.
- **No interrumpas una operación** para hacer preguntas. Espera a que el operador termine el ciclo o a que tu acompañante te indique el momento.
- **No prometas soluciones.** Un "eso lo arreglamos la próxima semana" dicho en el piso se recuerda durante años si no se cumple.

## Si la visita es para un proyecto concreto

Cuando vas a la planta porque estás por diseñar o cambiar un sistema, la visita tiene que darte información específica. Antes de salir del piso, asegúrate de poder responder:

- **¿Quién usará la solución y en qué momento del turno?** No es lo mismo un operador con las manos ocupadas que un supervisor revisando indicadores al final del día.
- **¿Dónde estará físicamente?** Pantalla fija, tablet, lector de códigos, PC de supervisión. Y en qué condiciones de luz, ruido y suciedad.
- **¿Qué conectividad hay en ese punto?** Cable, Wi-Fi, ninguna. No lo supongas: pregúntalo y, si puedes, compruébalo.
- **¿Qué pasa si la solución no está disponible?** Cómo se trabajaría mientras tanto y cuánto tiempo puede la línea funcionar sin ella.
- **¿Cuándo se puede instalar?** Qué ventanas de mantenimiento existen y quién las autoriza.

## Después de la visita

- **Agradece y comparte lo que aprendiste** con tu acompañante, para confirmar que entendiste bien.
- **Escribe tres hallazgos** concretos: un problema que viste, una oportunidad y una restricción que no conocías.
- **Cuéntalo a tu equipo.** Una visita de una persona puede cambiar la forma en que todo el equipo de IT piensa sobre la planta.
- **Vuelve.** Una visita rompe el hielo, las visitas regulares construyen confianza. Cuando IT tiene cara y nombre en la planta, deja de ser "el departamento de las contraseñas".

## Un ejemplo de lo que puede revelar una visita

Imagina a un analista de IT que da soporte a la aplicación de registro de paros de una línea de ensamble. En los tickets, el problema es siempre el mismo: "la aplicación es lenta". El servidor tiene recursos de sobra y la base de datos responde bien, así que el ticket se cierra una y otra vez sin cambios.

En la visita descubre tres cosas que ningún ticket mencionaba. La primera: la PC de la estación está a cuatro metros del puesto del operador, que tiene que dejar la pieza, caminar, registrar y volver. La segunda: la pantalla pide iniciar sesión cada vez que se bloquea, y se bloquea cada cinco minutos por una política corporativa pensada para oficinas. La tercera: el operador tiene que elegir el motivo de paro entre 47 opciones en una lista desplegable.

La aplicación no era lenta. El proceso de registrar un paro tomaba casi un minuto por razones que no tenían nada que ver con el servidor. Con esa información, las soluciones son otras: mover la pantalla, ajustar la política de bloqueo para ese tipo de equipo y reducir los motivos a los diez más frecuentes. Nada de eso habría salido de una reunión en la oficina.

## Convertir la visita en un hábito

Las empresas que mejor conectan IT y Operaciones no dependen de la iniciativa individual. Lo vuelven parte de la forma de trabajar:

- **Recorridos de planta en la inducción** de todo el personal nuevo de IT.
- **Una visita al trimestre** por persona del equipo, con un área distinta cada vez.
- **Un "padrino" en planta** para cada analista o ingeniero de IT que soporta sistemas operativos.
- **Proyectos que arrancan en el piso.** Ningún requisito de una aplicación de planta se escribe sin haber visto el proceso al menos una vez.

Nada de esto cuesta mucho. Lo que cuesta es no hacerlo: requisitos mal entendidos, soluciones que nadie usa y una distancia entre IT y la planta que crece con cada proyecto.

La próxima vez que vayas a diseñar algo para la planta, revisa si alguien de tu equipo ha caminado esa línea en los últimos seis meses. Si la respuesta es no, agenda la visita antes de escribir el primer requisito.


---

**Siguiente lectura:** [De los silos felices a la convergencia de datos: 50 años de IT y OT](/blog/de-los-silos-a-la-convergencia-de-datos-50-anos-de-it-y-ot), el siguiente artículo de la serie IT/OT.
