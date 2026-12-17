---
id: la-seguridad-por-oscuridad-en-ot-ya-no-existe
title: "La seguridad por oscuridad en OT ya no existe"
date: "23-Nov-2026"
author: "Pablo Lucero"
category: "Ciberseguridad Industrial"
image: "/images/posts/post-026-seguridad-por-oscuridad/00-portada.jpg"
excerpt: "Protocolos propietarios, redes aisladas y "no somos objetivo": por qué las defensas basadas en que nadie conoce tus sistemas dejaron de funcionar en OT y qué hacer en su lugar."
seoDescription: "Protocolos propietarios, redes aisladas y «no somos objetivo»: por qué la seguridad por oscuridad dejó de funcionar en OT y qué hacer en su lugar."
---

Durante años, la ciberseguridad de muchas plantas descansó sobre tres supuestos que casi nadie decía en voz alta:

1. "Nuestros protocolos son raros, nadie sabe cómo funcionan."
2. "La red de planta está aislada, no se conecta con nada."
3. "Somos una fábrica, no un banco, a nadie le interesa atacarnos."

Eso se llama seguridad por oscuridad: estar protegido porque nadie conoce tus sistemas. Funcionó mientras OT vivía en silos. Hoy los tres supuestos son falsos.

## Por qué funcionó durante tanto tiempo

Conviene ser justos: la seguridad por oscuridad no fue una ingenuidad. En los años ochenta y noventa, los sistemas de control usaban redes propietarias, hardware especializado y software que solo conocían el fabricante y unos pocos integradores. Para atacar una planta había que tener acceso físico, conocer el sistema específico y saber qué hacer con él. Pocas personas en el mundo reunían esas tres condiciones, y casi ninguna tenía motivos para hacerlo.

El problema es que el entorno cambió y muchas prácticas no. La planta adoptó Ethernet, Windows y conexiones con el resto de la empresa, pero la mentalidad de "aquí nadie entra" se quedó.

## Supuesto 1: "nuestros protocolos son raros"

Modbus, Profinet, EtherNet/IP, S7 y OPC están documentados, se enseñan en cursos y tienen bibliotecas de código abierto para leerlos y escribirlos. Existen buscadores en Internet que indexan equipos industriales expuestos. Y muchos de estos protocolos se diseñaron cuando la red era de confianza: no tienen autenticación ni cifrado. Cualquiera que llegue a la red puede enviar un comando.

Esto significa que la barrera ya no es el conocimiento. Un estudiante con una laptop y un tutorial puede leer y escribir registros en un PLC si tiene acceso a la red. La pregunta relevante deja de ser "¿alguien sabe cómo funciona?" y pasa a ser "¿quién puede llegar hasta aquí?".

## Supuesto 2: "la red está aislada"

El aislamiento total (*air gap*) es más raro de lo que se cree. La red de planta se conecta, aunque sea a ratos, a través de:

- La laptop del proveedor que viene a dar soporte.
- Memorias USB para cargar programas o sacar reportes.
- Conexiones de acceso remoto que se instalaron "temporalmente" hace años.
- La integración con el MES, el ERP o el historiador corporativo.
- Un router 4G que alguien colocó en un tablero para monitorear una máquina.

Cada una de esas conexiones es una puerta. Y casi nunca están todas inventariadas.

Además, el aislamiento tiene un costo operativo. Una red realmente aislada no puede enviar datos al ERP, no permite soporte remoto y obliga a mover archivos a mano. Por eso, con el tiempo, casi todas las redes "aisladas" terminan con alguna excepción, y las excepciones son justamente las que nadie controla.

## Supuesto 3: "no somos objetivo"

El ransomware no elige víctimas por su prestigio, sino por su capacidad de pagar y su urgencia por volver a operar. Una planta parada pierde dinero cada hora, y eso la convierte en un blanco ideal. Además, muchos ataques ni siquiera apuntan a la planta: llegan por la red corporativa y se propagan hasta donde pueden. Lo veremos en detalle en el próximo artículo.

<figure class="diagrama">
  <img width="592" height="325" src="/images/posts/post-026-seguridad-por-oscuridad/01-supuestos-vs-realidad.svg" alt="Diagrama: protocolos desconocidos, red aislada y nadie nos ataca frente a protocolos documentados, conexiones de terceros y ransomware oportunista" />
  <figcaption>Los tres supuestos de la seguridad por oscuridad frente a la realidad actual.</figcaption>
</figure>

## Un escenario frecuente

Para ver cómo se combinan los tres supuestos, imagina este caso. Un proveedor de una máquina de inyección necesita dar soporte remoto. Para no complicarse, instala un router con acceso a Internet dentro del tablero de la máquina y deja configurado un software de escritorio remoto en el PC de la HMI, con una contraseña sencilla que comparte con todos sus técnicos. Nadie en la planta lo registra porque "es temporal".

Dos años después, ese PC sigue con la misma versión de Windows y la misma contraseña. El router sigue ahí. La red de la máquina está conectada a la red de la línea para que el MES lea los conteos. Nadie diría que la planta está expuesta a Internet. Y sin embargo lo está, a través de una puerta que nadie recuerda haber abierto.

Ninguna de estas decisiones fue malintencionada. Cada una resolvía un problema real. El resultado, sumado, es una planta mucho más accesible de lo que su gente cree.

## Qué funciona en lugar de la oscuridad

La buena noticia es que no hace falta empezar por herramientas costosas. Lo básico, bien hecho, reduce la mayor parte del riesgo:

- **Inventario de activos y conexiones.** No puedes proteger lo que no sabes que existe. Empieza por saber qué equipos hay, qué sistema operativo tienen y con qué se conectan.
- **Segmentación por zonas.** Separar la red corporativa de la red de planta, y dentro de la planta separar áreas, con conductos controlados entre ellas. La serie de normas IEC 62443 ofrece un marco para hacerlo.
- **Acceso remoto controlado.** Un único punto de entrada, con usuarios individuales, doble factor y sesiones registradas. Nada de conexiones permanentes del proveedor.
- **Respaldos probados y fuera de línea** de programas de PLC, configuraciones de SCADA y servidores.
- **Monitoreo del tráfico** en la red de planta, para detectar lo que no debería estar ahí.
- **Gestión de medios removibles:** estaciones de escaneo para USB y reglas claras sobre su uso.
- **Cuentas individuales** en HMI, SCADA y estaciones de ingeniería, en lugar de un usuario compartido por todo el turno, para saber quién hizo cada cambio.

## Por dónde empezar con pocos recursos

Muchas plantas medianas no tienen un equipo dedicado a ciberseguridad OT. Si es tu caso, este orden de prioridades da resultados rápidos:

| Paso | Acción | Esfuerzo |
|---|---|---|
| 1 | Listar todas las formas de acceso externo a la red de planta | Bajo |
| 2 | Eliminar o controlar los accesos remotos no gestionados | Bajo a medio |
| 3 | Respaldar programas de PLC y configuraciones críticas, y probar una restauración | Medio |
| 4 | Separar la red de planta de la corporativa con un firewall y reglas mínimas | Medio |
| 5 | Inventariar equipos, sistemas operativos y versiones | Medio |
| 6 | Definir reglas para USB y laptops de terceros | Bajo |
| 7 | Incorporar monitoreo de red en las áreas más críticas | Medio a alto |

Los primeros pasos no requieren grandes inversiones, pero sí coordinación entre OT, IT y mantenimiento. Y cada uno reduce una parte concreta del riesgo.

## Qué pedirle a los proveedores

Una parte importante del riesgo en OT llega con las máquinas y los servicios de terceros. Incluir algunos requisitos básicos en las compras y en los contratos de soporte evita muchos problemas:

- **Que declaren qué software y qué conexiones trae el equipo**, incluidos módulos de acceso remoto, routers o servicios en la nube.
- **Que no instalen accesos remotos propios.** El soporte remoto debe pasar por el punto de entrada que define la planta.
- **Que permitan cambiar las contraseñas por defecto** y entreguen la documentación para hacerlo.
- **Que indiquen qué sistema operativo usa cada PC o HMI y hasta cuándo tendrá soporte**, y cómo se gestionan las actualizaciones.
- **Que entreguen respaldos** de programas y configuraciones al momento de la puesta en marcha y después de cada cambio.
- **Que sus técnicos sigan las reglas de la planta** para laptops y medios removibles.

Estos requisitos no encarecen mucho una compra, pero cambian la conversación: el proveedor deja de decidir solo cómo se conecta su equipo a tu red.

## El rol de cada área

La ciberseguridad de planta no puede ser responsabilidad de una sola persona. Un reparto básico ayuda a que nada quede en el aire:

| Área | Responsabilidad principal |
|---|---|
| OT / Automatización | Inventario de equipos de control, respaldos de PLC y SCADA, cambios en la red de planta |
| IT | Firewall entre redes, identidades, acceso remoto centralizado, monitoreo |
| Mantenimiento | Control de laptops y USB de técnicos y proveedores, reporte de equipos nuevos |
| Producción | Reportar comportamientos extraños, respetar las reglas de acceso en la línea |
| Compras | Incluir requisitos de seguridad en contratos de equipos y servicios |
| Gerencia | Priorizar, asignar recursos y decidir el nivel de riesgo aceptable |

## La ventaja de OT

Las redes de planta tienen algo que las redes de oficina no tienen: son predecibles. Los mismos equipos se comunican con los mismos equipos, de la misma forma, todo el día. Eso hace que cualquier comportamiento extraño sea más fácil de detectar. Bien aprovechada, esa predictibilidad es una defensa mucho mejor que la oscuridad.

En una oficina, un usuario puede conectarse a cientos de sitios distintos en un día y eso es normal. En una línea de producción, si un PC de supervisión empieza a comunicarse con una dirección que nunca había visto, o si un PLC recibe un comando de escritura desde un equipo que normalmente solo lee, es una señal clara de que algo cambió. Esa es la base de las herramientas de monitoreo industrial, y también de cualquier revisión manual bien hecha.

Aprovechar esa ventaja no requiere empezar con una plataforma costosa. Basta con documentar qué conversaciones son normales en una línea (qué equipos hablan con cuáles, con qué protocolos y en qué horarios) y revisar periódicamente si aparece algo nuevo. Cuanto mejor conozcas tu red, menos dependes de que nadie más la conozca.

Finalmente, haz una lista de todas las formas en que alguien externo puede llegar hoy a la red de tu planta: proveedores, USB, accesos remotos, routers 4G. Si la lista te toma más de cinco minutos o te genera dudas, ese es tu primer proyecto de ciberseguridad.


---

**Siguiente lectura:** [El próximo WannaCry es más probable que el próximo Stuxnet](/blog/proximo-wannacry-mas-probable-que-proximo-stuxnet), el siguiente artículo de la serie IT/OT.
