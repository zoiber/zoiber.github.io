---
id: proximo-wannacry-mas-probable-que-proximo-stuxnet
title: "El próximo WannaCry es más probable que el próximo Stuxnet"
date: "25-Nov-2026"
author: "Pablo Lucero"
category: "Ciberseguridad Industrial"
image: "/images/posts/post-027-wannacry-vs-stuxnet/00-portada.jpg"
excerpt: "Los ataques sofisticados de estados acaparan titulares, pero lo que más paraliza plantas es el ransomware que entra por IT. Qué aprender de WannaCry y Colonial Pipeline."
seoDescription: "Los ataques de estados acaparan titulares, pero lo que más paraliza plantas es el ransomware que entra por IT. Lecciones de WannaCry y Colonial Pipeline."
---

Cuando se habla de ciberseguridad industrial, la historia que todos recuerdan es Stuxnet: un gusano diseñado para sabotear centrifugadoras de enriquecimiento de uranio en Irán, descubierto en 2010. Fue sofisticado, dirigido, costoso y, casi con seguridad, obra de estados. Es fascinante, pero es poco representativo de lo que enfrenta una planta común.

La amenaza más probable para tu planta no es un Stuxnet. Es el próximo WannaCry.

## Dos tipos de amenaza, dos tipos de preparación

Vale la pena poner lado a lado los dos extremos, porque la diferencia cambia dónde conviene invertir:

| | Ataque dirigido tipo Stuxnet | Ransomware tipo WannaCry |
|---|---|---|
| Quién está detrás | Estados o grupos con muchos recursos | Grupos criminales u oportunistas |
| Objetivo | Un proceso o una instalación específica | Cualquier organización que pueda pagar |
| Cómo entra | Investigación previa, accesos preparados durante meses | Correos, credenciales robadas, vulnerabilidades conocidas sin parche |
| Qué busca | Dañar o manipular el proceso físico | Cifrar sistemas y cobrar un rescate |
| Probabilidad para una planta común | Baja | Alta |
| Defensa principal | Capacidades avanzadas de detección y respuesta | Higiene básica, segmentación, respaldos y continuidad |

Esto no significa ignorar los ataques dirigidos. Significa que la mayoría de las plantas obtiene mucha más reducción de riesgo con lo básico bien hecho que con defensas sofisticadas contra amenazas poco probables.

## Lo que enseñó WannaCry

En mayo de 2017, WannaCry se propagó por cientos de miles de computadores en todo el mundo aprovechando una vulnerabilidad de Windows para la que ya existía un parche. No buscaba fábricas: cifraba lo que encontraba. Aun así, varias automotrices tuvieron que detener plantas.

Un mes después del brote principal, Honda tuvo que [parar su planta de Sayama en Japón](https://m.washingtontimes.com/news/2017/jun/21/wannacry-virus-forces-honda-car-plant-halt-operati/) por más de 24 horas, con un impacto de unos 1.000 vehículos, porque el ransomware había llegado a computadores de varias plantas que no habían quedado protegidos.

Nadie atacó a Honda en particular. Fue daño colateral.

La lección no es que Honda hiciera algo especialmente mal. Es que en una planta siempre hay equipos difíciles de actualizar: PC que controlan máquinas, sistemas operativos antiguos, software de proveedores que no se puede tocar sin autorización. Un gusano que se propaga solo encuentra justamente esos equipos.

## Lo que enseñó Colonial Pipeline

En mayo de 2021, el ransomware DarkSide cifró sistemas de la red corporativa de Colonial Pipeline, el oleoducto que abastece cerca del 45 % del combustible de la costa este de Estados Unidos. Según los [análisis publicados después del incidente](https://www.controleng.com/lessons-learned-from-the-colonial-pipeline-attack), el daño se limitó a IT, pero la empresa detuvo el oleoducto como precaución porque no podía asegurar que el ataque no se propagara a OT. El resultado fue escasez de combustible y compras de pánico durante días.

El sistema de control no fue cifrado y aun así la operación se detuvo. Esa es la lección central.

## Por qué el ransomware para plantas aunque no toque el control

<figure class="diagrama">
  <img width="986" height="389" src="/images/posts/post-027-wannacry-vs-stuxnet/01-ransomware-detiene-planta.svg" alt="Diagrama: el ransomware entra por IT, cifra servidores y deja sin ERP, MES ni despacho, si no hay segmentación llega a OT, y la falta de visibilidad obliga a una parada preventiva" />
  <figcaption>Por qué el ransomware detiene una planta aunque no toque el control.</figcaption>
</figure>

Una planta moderna depende de IT más de lo que parece. Si el ERP no entrega órdenes, si el sistema de etiquetado no imprime o si no se puede facturar ni despachar, la línea se detiene aunque los PLC funcionen perfectamente. Y si no sabes hasta dónde llegó el ataque, la decisión prudente es parar.

Los datos lo confirman. El [informe anual de Dragos publicado en 2025](https://www.businesswire.com/news/home/20250225734979/en) señala que la manufactura concentra más de la mitad de las víctimas de ransomware entre las organizaciones industriales, que el 25 % de los casos que observaron implicó el cierre total de un sitio OT y que el 75 % causó algún grado de interrupción de la operación.

## Las primeras 24 horas

Cuando el ransomware aparece, las decisiones de las primeras horas determinan cuánto dura la crisis. Un plan mínimo debería responder, antes de que ocurra:

1. **Quién declara el incidente** y quién decide si se detiene la planta. En la madrugada no hay tiempo para buscar al responsable.
2. **Cómo se aísla la planta de la red corporativa.** Qué conexión se corta, dónde está físicamente y quién puede hacerlo.
3. **Cómo se sabe si OT está afectado.** Qué equipos se revisan primero y con qué criterio se decide que es seguro seguir operando.
4. **Cómo se sigue produciendo, si es posible.** Órdenes impresas de respaldo, etiquetas preimpresas, registros manuales temporales.
5. **Cómo se comunica.** A la gerencia, a los clientes, a los proveedores y, si aplica, a las autoridades.
6. **Desde dónde se restaura.** Qué respaldos existen, dónde están y en qué orden se recuperan los sistemas.

Las empresas que salen más rápido de un incidente no son necesariamente las que tienen mejores herramientas, sino las que ya habían practicado estas respuestas.

## Qué debería preguntar el Gerente

No hace falta ser experto en ciberseguridad para hacer las preguntas correctas:

- **¿Qué sistemas de IT necesita la planta para producir y despachar?** ERP, MES, etiquetado, básculas, impresoras. Esa lista define el verdadero alcance del riesgo.
- **¿Podemos operar en modo manual o degradado?** ¿Por cuánto tiempo? ¿Lo hemos practicado alguna vez?
- **¿Las redes de IT y de planta están segmentadas?** ¿Sabríamos en pocas horas si un ataque llegó a OT?
- **¿Tenemos respaldos fuera de línea y los hemos restaurado alguna vez?** Un respaldo que nunca se probó es una esperanza, no un plan.
- **¿Hemos hecho un ejercicio de mesa** simulando un ransomware un lunes a las 6 de la mañana, con producción, IT, OT y la gerencia en la misma sala?

## El ejercicio de mesa: la inversión más barata

Un ejercicio de mesa es una simulación conversada. Se reúne a las personas que tendrían que actuar en un incidente real y se les plantea un escenario: "Son las 5:40 de la mañana. El supervisor del primer turno reporta que el MES no carga y que en las PC de la oficina de producción aparece un mensaje pidiendo un rescate. ¿Qué hacemos?".

Durante dos o tres horas, el grupo recorre las decisiones paso a paso. Casi siempre aparecen vacíos que nadie había notado: el número de teléfono del proveedor de respaldos no está actualizado, nadie sabe quién puede autorizar detener la planta, las etiquetas de despacho dependen de un servidor que no tiene respaldo. Cada vacío encontrado en una sala de reuniones es un problema menos en una crisis real.

No requiere software ni consultores. Solo tiempo, un escenario realista y la disposición a descubrir lo que no funciona.

## Mapear las dependencias de la planta

La pregunta más reveladora para un Gerente es cuánto depende la planta de IT para seguir funcionando. Casi siempre la respuesta es "más de lo que creíamos". Un mapa simple ayuda a verlo:

| Proceso de planta | Sistema del que depende | ¿Puede seguir sin él? | Alternativa manual |
|---|---|---|---|
| Recibir órdenes de producción | ERP | Unas horas, con las órdenes ya liberadas | Órdenes impresas del día |
| Secuenciar la línea | MES | Depende del grado de automatización | Secuencia manual del supervisor |
| Cargar el modelo en las máquinas | MES o servidor de recetas | Solo si las recetas están en el PLC | Selección manual en la HMI |
| Imprimir etiquetas de producto | Servidor de etiquetado | No, si cada etiqueta lleva número de serie | Rango de etiquetas preimpresas |
| Registrar resultados de prueba | Base de datos de calidad | Sí, si el banco guarda localmente | Respaldo local y carga posterior |
| Despachar | ERP y sistema de facturación | No | Acuerdo previo con clientes clave |

Hacer este ejercicio una vez, con producción, IT y OT en la misma sala, revela los puntos donde un ataque a IT detendría la planta. Y permite preparar alternativas antes de necesitarlas, no durante la crisis.

## Lo que la segmentación sí y no resuelve

Segmentar la red de planta de la red corporativa es una de las medidas más efectivas contra el ransomware. Si el ataque cifra la oficina pero no puede cruzar a la planta, los PLC, las HMI y el SCADA siguen funcionando.

Pero la segmentación no resuelve las dependencias funcionales. Si la línea necesita el ERP para recibir órdenes o el servidor de etiquetas para despachar, la planta se detiene igual, aunque ningún equipo de control haya sido tocado. Por eso la segmentación debe ir acompañada de dos cosas: sistemas de planta capaces de operar un tiempo sin la red corporativa, y la confianza, basada en monitoreo, para saber que el ataque no cruzó y que es seguro seguir produciendo. Colonial Pipeline mostró que, sin esa confianza, la decisión prudente es parar.

## Prepararse para lo probable

Prepararse para un Stuxnet requiere recursos que pocas empresas tienen. Prepararse para un WannaCry está al alcance de cualquiera: parches donde se pueda, segmentación donde no, respaldos probados, inventario de dependencias y un plan para seguir operando. No es glamoroso, pero es lo que mantiene la planta funcionando.

La ventaja es que casi todas estas medidas protegen contra muchas amenazas a la vez. Un buen respaldo sirve contra el ransomware, contra un disco dañado y contra un error humano. Una red segmentada contiene un gusano, pero también una mala configuración. Invertir en lo probable no deja desprotegida a la planta frente a lo improbable: construye la base sobre la que se apoyan las defensas más avanzadas.

Finalmente, pide a tu equipo una lista de los sistemas de IT sin los cuales la planta no puede producir o despachar. Si esa lista no existe, tu plan de continuidad tiene un hueco del tamaño de tu planta.


---

**Siguiente lectura:** [Gemelo físico y gemelos digitales: los dos mundos en los que vive una planta](/blog/gemelo-fisico-y-gemelos-digitales-los-dos-mundos-de-una-planta), el siguiente artículo de la serie IT/OT.
