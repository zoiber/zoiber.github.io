---
id: cia-vs-siac-prioridades-it-operaciones
title: "CIA vs. SIAC: por qué IT y Operaciones ordenan sus prioridades al revés"
date: "26-Oct-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-015-cia-vs-siac/00-portada.jpg"
excerpt: "IT protege la información con la tríada CIA, Operaciones protege a las personas y la producción con SIAC. Mismas palabras, órdenes y significados distintos."
seoTitle: "CIA vs. SIAC: las prioridades de IT y Operaciones"
---

Antes de entrar en materia, una aclaración sobre las siglas, porque ambas vienen del inglés y se usan así en la industria:

- **CIA** = *Confidentiality, Integrity, Availability* → Confidencialidad, Integridad y Disponibilidad. Es la tríada clásica de la seguridad de la información.
- **SIAC** = *Safety, Integrity, Availability, Confidentiality* → Seguridad de las personas, Integridad, Disponibilidad y Confidencialidad. Es una forma de resumir la jerarquía de prioridades de OT u Operaciones.

Ojo con un detalle de traducción: en inglés, *safety* (proteger a las personas y el ambiente) y *security* (proteger sistemas contra amenazas) son palabras distintas. En español ambas se dicen "seguridad", y esa ambigüedad provoca más de un malentendido en las reuniones IT/OT. La *S* de SIAC es *safety*: la seguridad de las personas.

## El orden cuenta la historia

<figure class="diagrama">
  <img width="625" height="577" src="/images/posts/post-015-cia-vs-siac/01-cia-vs-siac.svg" alt="Diagrama: la tríada CIA de IT frente a la jerarquía SIAC de Operaciones, la confidencialidad pasa del primer al último puesto" />
  <figcaption>CIA y SIAC: la confidencialidad pasa del primer puesto en IT al último en Operaciones.</figcaption>
</figure>

**IT ordena por CIA.** Primero protege los datos del acceso no autorizado, después evita modificaciones indebidas y, en tercer lugar, garantiza que los sistemas estén disponibles. Es una jerarquía forjada en décadas de defender sistemas empresariales contra filtraciones, fraudes e incumplimientos regulatorios. Para un banco, una aseguradora o el área de recursos humanos, que se filtren los datos de clientes o de empleados es el peor escenario posible.

**OT ordena por SIAC.** Primero, las personas y el ambiente, sin excepciones. Después, la integridad física de los equipos. Luego, que la producción siga. Y al final, la confidencialidad, que en planta suele significar proteger la receta o el proceso como propiedad intelectual. Esta jerarquía nació de accidentes reales, lesiones reales y la certeza de que en manufactura una mala decisión tiene consecuencias físicas.

## Por qué cada orden tiene sentido

Vale la pena entender de dónde viene cada jerarquía, porque ninguna es arbitraria.

En una oficina, el peor día imaginable es una filtración de datos: información de clientes expuesta, sanciones regulatorias, pérdida de reputación. Una caída del correo durante dos horas es molesta, pero rara vez es catastrófica. Por eso la confidencialidad está primero y la disponibilidad al final.

En una planta, el peor día imaginable es un accidente: una persona herida, un incendio, una fuga. Después viene el daño a un equipo crítico que puede tardar meses en reemplazarse. Después, la línea parada. Que alguien vea los parámetros del horno de curado es preocupante, pero no está en la misma escala. Por eso la seguridad de las personas está primero y la confidencialidad al final.

Esa diferencia también explica por qué en planta existen los sistemas instrumentados de seguridad: capas de protección independientes del control normal, diseñadas para llevar el proceso a un estado seguro si algo sale mal. Para Operaciones, cualquier cosa que pueda interferir con esas capas es intocable.

## Mismas palabras, otros significados

Lo más traicionero no es el orden, sino que dos palabras se repiten con sentidos distintos:

| Término | En IT (CIA) | En OT (SIAC) |
|---|---|---|
| Integridad | Que un dato no se altere sin autorización | Que el equipo y el sistema de control no fallen ni sean manipulados |
| Disponibilidad | Que el sistema responda cuando lo necesitan | Que la línea produzca el máximo tiempo posible |
| Confidencialidad | Prioridad número uno | Última prioridad, aunque importa (la receta) |
| Seguridad de las personas | No existe en la tríada | Prioridad absoluta |

Cuando alguien de IT dice "esto compromete la integridad", piensa en una base de datos. Cuando alguien de planta escucha "integridad", piensa en una prensa o un enclavamiento. Ambos asienten y cada uno se va con una idea distinta de lo acordado.

## Un ejemplo concreto: el parche nocturno

Para IT, desplegar parches automáticos por la noche en toda la empresa es una buena práctica: cierra vulnerabilidades (C e I) sin molestar a nadie. Para Operaciones, ese mismo reinicio en un equipo que controla la línea a mitad de turno puede dañar el equipo, crear un riesgo para las personas o, como mínimo, parar la producción (S, I y A). La misma acción es responsable para un modelo e imprudente para el otro.

## Otro ejemplo: el acceso remoto del proveedor

Un fabricante de máquinas pide acceso remoto permanente para dar soporte a su equipo. Desde la mirada de Operaciones, es una gran idea: si la máquina falla a las tres de la mañana, el proveedor puede diagnosticarla sin viajar, y la línea vuelve a producir antes (disponibilidad). Desde la mirada de IT, es una puerta abierta desde internet hacia la red de planta, con credenciales que no controla la empresa (confidencialidad e integridad).

La salida no es elegir un ganador, sino diseñar una solución que respete ambas jerarquías: acceso remoto mediado por la empresa, que se habilita solo cuando hay una solicitud, con autenticación fuerte, registro de lo que se hace y un responsable interno que lo autoriza. Así se cuida la disponibilidad sin sacrificar la seguridad, y la seguridad sin bloquear la operación.

## Cómo traducir entre CIA y SIAC

Algunas prácticas que ayudan a que IT y Operaciones hablen el mismo idioma:

- **Nombrar siempre el objeto.** En lugar de "integridad", decir "integridad de los datos de producción" o "integridad del sistema de control". En lugar de "seguridad", decir "seguridad de las personas" o "ciberseguridad".
- **Evaluar cada cambio con las cuatro letras de SIAC.** ¿Puede afectar a las personas? ¿Puede dañar un equipo o alterar el control? ¿Puede parar la producción? ¿Puede exponer información sensible?
- **Usar un marco común.** La serie de normas [ISA/IEC 62443](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards) está pensada precisamente para la ciberseguridad de sistemas de automatización y control industrial, y conecta la mirada de OT con la de IT y la seguridad de procesos con la ciberseguridad. Usarla como referencia compartida evita que cada lado invente sus propias reglas.
- **Incluir a seguridad industrial en las decisiones de ciberseguridad.** Las personas que gestionan la seguridad de los procesos entienden mejor que nadie qué consecuencias físicas puede tener un incidente digital.

## Otros falsos amigos del vocabulario IT/OT

Integridad y disponibilidad no son las únicas palabras que confunden. Hay varias más que conviene aclarar al inicio de cualquier proyecto conjunto:

| Palabra | Lo que suele entender IT | Lo que suele entender OT |
|---|---|---|
| Tiempo real | Que la pantalla se actualiza en segundos | Que el control responde en milisegundos, con tiempos garantizados |
| Sistema crítico | Un sistema que, si cae, afecta al negocio | Un sistema que, si falla, puede afectar a personas o equipos |
| Red | La red corporativa, con usuarios y servidores | La red de control, con PLC, variadores y dispositivos de campo |
| Actualización | Un parche que se aplica y se verifica | Un cambio que puede alterar el comportamiento de una máquina |
| Respaldo | Una copia de datos que se puede restaurar | También el programa del PLC, la receta y la configuración del equipo |

Ninguna de estas definiciones es incorrecta. El problema es asumir que el otro usa la misma.

## Un ejercicio para tu próxima reunión

Si quieres hacer visible esta diferencia en tu empresa, prueba algo simple. Reúne a dos o tres personas de IT y dos o tres de Operaciones o de OT. Pide a cada grupo, por separado, que ordene de más a menos importante cuatro palabras escritas en tarjetas: seguridad de las personas, integridad, disponibilidad y confidencialidad. Después pídeles que expliquen qué entendieron por cada una.

Casi siempre aparecen las dos jerarquías y, sobre todo, los distintos significados. Es una forma rápida de pasar de "ellos no entienden" a "estamos hablando de cosas distintas", y abre la puerta a acordar un vocabulario común para el proyecto.

## Ambos tienen razón

En resumen: el problema no es que un lado esté equivocado, sino que optimizan objetivos genuinamente distintos, hablan idiomas distintos y nadie se molestó en contratar un traductor. El primer paso para colaborar no es elegir un modelo ganador, sino reconocer que ambos son racionales en su contexto.

## Qué cambia cuando la planta se conecta

Durante décadas, las dos jerarquías convivieron sin chocar demasiado porque vivían en mundos separados: la red de oficina por un lado, las máquinas por otro. Eso ya no es así. Hoy la planta envía datos al ERP, los sensores inalámbricos reportan a plataformas en la nube, los proveedores dan soporte remoto y los modelos de IA consumen datos de producción.

Cada una de esas conexiones obliga a aplicar las dos jerarquías a la vez. Un flujo de datos de producción hacia la nube tiene que ser confidencial e íntegro (CIA), y al mismo tiempo no puede abrir un camino que permita alterar el control o detener la línea (SIAC). Por eso, en una arquitectura bien diseñada, los datos salen de la planta por caminos controlados y, por defecto, solo en una dirección. Escribir hacia el control se permite únicamente en casos acotados, aprobados y registrados.

Y a medida que la planta se conecta, las dos jerarquías se vuelven necesarias al mismo tiempo. Un sistema de datos industriales tiene que proteger la información como lo haría IT, y no poner en riesgo a las personas ni al proceso como exige Operaciones. Quien entiende las dos se vuelve indispensable en cualquier proyecto de convergencia.

En tu próxima reunión con IT, cuando aparezcan "integridad", "disponibilidad" o "seguridad", pide que se diga explícitamente si hablan de datos, de equipos o de personas. Te ahorrará semanas de malentendidos.


---

**Siguiente lectura:** ["Primero, no explotar": cómo evalúa OT una tecnología nueva](/blog/primero-no-explotar-como-evalua-ot-una-tecnologia-nueva), el siguiente artículo de la serie IT/OT.
