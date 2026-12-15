---
id: industria-de-procesos-manufactura-infraestructura-critica
title: "Procesos, manufactura e infraestructura crítica"
date: "23-Oct-2026"
author: "Pablo Lucero"
category: "Transformación Digital Industrial"
image: "/images/posts/post-014-procesos-manufactura-infraestructura/00-portada.jpg"
excerpt: "Industria de procesos, manufactura e infraestructura crítica: qué las distingue y por qué ese contexto cambia cómo se diseña cualquier solución digital."
---

Decir "trabajo en la industria" es tan vago como decir "trabajo con computadoras". Para quien llega desde IT, la primera pregunta útil no es qué software usa la planta, sino cómo se transforma el material. El mundo industrial se puede agrupar en tres grandes categorías, y cada una impone reglas distintas a la digitalización: qué datos importan, cuánto cuesta un error, cuándo se puede cambiar algo y qué sistemas de control vas a encontrar.

## Industria de procesos: materiales que fluyen

Transforma materias primas (líquidos, gases o sólidos a granel) mediante reacciones químicas o físicas: petróleo que se convierte en combustible, gas natural refinado en químicos, ingredientes que se mezclan y calientan para hacer medicamentos o alimentos, minerales que se convierten en cemento o acero.

Funciona de dos maneras:

- **Producción continua:** el material fluye las 24 horas, como en una refinería o una cementera que nunca se detiene. Arrancar y parar es caro y riesgoso, así que se busca operar estable durante meses.
- **Producción por lotes:** cantidades definidas pasan por pasos secuenciales siguiendo una receta, como en la química de especialidades, la farmacéutica o las bebidas. Cada lote tiene su identidad y su historia.

Lo que la distingue es que se gestionan materiales que fluyen, no piezas que se ensamblan. Los datos clave son variables continuas (temperatura, presión, caudal, nivel, composición) y el control suele estar en un sistema de control distribuido (DCS), con lazos de control que se ajustan permanentemente.

## Manufactura: productos que se arman

Diseño, fabricación, ensamble e inspección se combinan para crear un producto que cumple especificaciones técnicas. Incluye automotriz, electrónica, alimentos envasados, aeroespacial y línea blanca. Muchas veces consume lo que produce la industria de procesos: el acero, el esmalte y los plásticos llegan a la planta para convertirse en una cocina o un refrigerador.

Dentro de la manufactura también hay variantes importantes:

- **Repetitiva de alto volumen:** muchas unidades iguales o parecidas, en líneas dedicadas.
- **Alta mezcla:** muchos modelos en la misma línea, con cambios frecuentes. La agilidad para cambiar de modelo es clave.
- **Por proyecto o pedido:** productos grandes o a medida, fabricados en pocas unidades.

Los datos clave son discretos: unidades producidas, tiempos de ciclo, paros, resultados de prueba, defectos. El control suele estar distribuido en muchos PLC, uno o varios por máquina, con HMI locales y, a veces, un SCADA que los integra.

## Infraestructura crítica: servicios que no pueden fallar

Agua potable, generación y distribución de energía, gas, control de vías y transporte. Activos y redes tan vitales que, si dejan de funcionar, la sociedad se desestabiliza. Aquí la disponibilidad no es un indicador: es una obligación pública y regulada.

Su particularidad es la geografía: los activos están repartidos en kilómetros de territorio (estaciones de bombeo, subestaciones, tanques, válvulas), muchas veces en lugares remotos y con comunicaciones limitadas. Por eso la telemetría y el SCADA de amplia cobertura son el corazón de su operación, y la ciberseguridad es un tema de seguridad nacional.

## Qué cambia para quien diseña soluciones

<figure class="diagrama">
  <img width="677" height="357" src="/images/posts/post-014-procesos-manufactura-infraestructura/01-tres-mundos-industriales.svg" alt="Diagrama: procesos, manufactura e infraestructura crítica, cada uno con su ancla de datos" />
  <figcaption>Cada mundo industrial tiene su propia ancla de datos.</figcaption>
</figure>

| | Procesos | Manufactura | Infraestructura crítica |
|---|---|---|---|
| Qué se gestiona | Flujo de material | Piezas y ensambles | Servicio continuo |
| Unidad de análisis | Activo, lote o campaña | Orden, modelo y número de serie | Activo y red geográfica |
| Dato típico | Temperatura, presión, caudal | Tiempos de ciclo, OEE, resultados de prueba | Niveles, presiones, consumo, telemetría |
| Control típico | DCS y lazos continuos | PLC por máquina, HMI, SCADA de línea | SCADA de amplia cobertura, RTU remotas |
| Costo de un error | Lote perdido o riesgo de seguridad | Retrabajo, desecho o reclamo de campo | Interrupción del servicio a la población |
| Ventana de cambio | Paradas programadas, a veces de años | Cambios de modelo y paradas cortas | Mínima, mucha redundancia |

Esto tiene consecuencias prácticas. Un modelo de datos pensado para lotes no sirve tal cual en una línea de ensamble donde lo importante es la unidad serializada. Un enfoque de despliegue que funciona en una planta discreta con paradas semanales puede ser inviable en una refinería que para cada cinco años. Y una arquitectura de comunicaciones diseñada para una planta compacta no funciona igual en una red de agua repartida por toda una ciudad.

## Qué sistemas vas a encontrar en cada mundo

Más allá del control, cada mundo tiene su propio ecosistema de sistemas de información, y conocerlo evita sorpresas:

- **En procesos**, el historiador es el rey: guarda años de variables continuas y es la fuente principal para analizar el proceso. Junto a él suelen estar un sistema de gestión de lotes (cuando la producción es por recetas), un sistema de laboratorio que registra los análisis de calidad y, en industrias reguladas como la farmacéutica, sistemas de registro electrónico de lotes con requisitos estrictos de validación.
- **En manufactura**, el centro de gravedad suele ser el MES, o al menos un sistema que registre qué se produjo, dónde y con qué resultado. Alrededor aparecen los bancos de prueba de fin de línea, los sistemas de trazabilidad, los registros de calidad y, muchas veces, bastantes hojas de cálculo que llenan los huecos entre sistemas.
- **En infraestructura crítica**, el SCADA de amplia cobertura y la telemetría son el núcleo, junto con sistemas de información geográfica que ubican cada activo en el territorio y sistemas de gestión de activos que planifican el mantenimiento de redes enteras.

Para alguien de IT, esto significa que la pregunta "¿dónde están los datos?" tiene respuestas muy distintas según el mundo. En procesos, probablemente en el historiador. En manufactura, repartidos entre el MES, los bancos de prueba y los PLC. En infraestructura, en el SCADA y en las estaciones remotas.

## Errores típicos al llegar desde IT

- **Pensar que todas las plantas son iguales.** Una solución que funcionó en una planta de alimentos no se copia tal cual en una de ensamble.
- **Diseñar el modelo de datos antes de entender la unidad de análisis.** Si tu modelo no tiene lugar para el número de serie, o para el lote, vas a rehacerlo.
- **Subestimar las regulaciones.** En farmacéutica y alimentos, cualquier sistema que toque datos de calidad puede requerir validación formal. En infraestructura crítica, la ciberseguridad tiene obligaciones legales.
- **Ignorar las ventanas de cambio.** Proponer una migración para "el próximo fin de semana" en una planta que solo para una vez al año es perder credibilidad en la primera reunión.

## La mayoría de las plantas son híbridas

Aquí viene un matiz que se olvida con frecuencia: muy pocas plantas pertenecen a un solo mundo. Una planta de electrodomésticos es, en su mayoría, manufactura: estampado, ensamble, pruebas. Pero dentro de ella hay procesos que se comportan como industria de procesos: el pretratamiento químico antes de pintar, los hornos de curado, el esmaltado, la inyección de espuma de poliuretano para el aislamiento de un refrigerador. En esas zonas importan las variables continuas, las recetas y la calidad por lote, igual que en una planta química.

Y la misma planta depende de servicios con lógica de infraestructura: la subestación eléctrica, el aire comprimido, el agua de enfriamiento. Si fallan, toda la operación se detiene.

Para quien diseña soluciones, esto significa que no hay un modelo de datos único para toda la planta. El modelo tiene que manejar unidades serializadas en el ensamble, lotes y variables continuas en los procesos térmicos y químicos, y activos de servicios con su propia lógica de disponibilidad. Reconocer esa mezcla desde el inicio evita rediseños costosos después.

## Preguntas para tu primera visita a una planta

Si vienes de IT y te toca trabajar con una planta que no conoces, estas preguntas te ubican rápido:

1. ¿Cómo entra el material y cómo sale el producto? ¿Fluye o se ensambla?
2. ¿Qué identifica a lo que se produce: un lote, una orden, un número de serie?
3. ¿Cada cuánto se para la planta y por cuánto tiempo?
4. ¿Qué pasa si algo sale mal a mitad de la producción? ¿Se pierde, se retrabaja, se reclama?
5. ¿Qué sistemas controlan el proceso: PLC, DCS, SCADA? ¿Quién los mantiene?
6. ¿Qué regulaciones aplican: sanitarias, ambientales, de seguridad, de exportación?

Con esas seis respuestas ya sabes buena parte de lo que necesitas para no diseñar algo que choque con la realidad.

La tercera y la cuarta pregunta, en particular, definen tu estrategia de despliegue. Si la planta para cada semana y un error cuesta retrabajo, puedes trabajar con entregas pequeñas y frecuentes, probando en una línea antes de pasar a las demás. Si la planta para una vez al año y un error cuesta un lote completo o un riesgo de seguridad, cada cambio tiene que llegar probado y validado, y el calendario del proyecto se organiza alrededor de esa única ventana. Ignorar esto es la forma más rápida de que un buen proyecto se atrase doce meses.

## Una aclaración de alcance

Esta serie se centra en la digitalización de los procesos físicos de estas industrias, no en cómo desarrollar productos inteligentes (el electrodoméstico conectado). Hablamos de la línea donde se fabrica el producto, no del firmware del producto. Ambos temas son importantes, pero involucran equipos, arquitecturas y problemas distintos.

Por tanto, antes de proponer una arquitectura, identifica en cuál de los tres mundos estás y cuál es tu "unidad de análisis". Esa sola decisión cambia el diseño del modelo de datos.


---

**Siguiente lectura:** [CIA vs. SIAC: por qué IT y Operaciones ordenan sus prioridades al revés](/blog/cia-vs-siac-prioridades-it-operaciones), el siguiente artículo de la serie IT/OT.
