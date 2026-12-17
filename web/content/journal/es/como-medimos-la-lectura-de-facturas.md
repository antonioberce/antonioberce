---
title: "Cómo medimos la lectura de facturas"
description: "El método del banco de pruebas de Berceon Docs: 50 facturas inventadas, 8 campos, errores graves contados uno a uno y lo que las cifras no dicen."
date: 2026-12-17
category: producto-tecnologia
tags: [berceon-docs, facturas, ocr, medicion]
draft: false
lead: "Antes de decir que un sistema «lee facturas» hay que saber cuánto acierta, cuándo se equivoca y si avisa al hacerlo. Este es el método con el que lo medimos en Berceon Docs, y sus primeros resultados."
sources:
  - title: "Real Decreto 1619/2012, de 30 de noviembre, por el que se aprueba el Reglamento por el que se regulan las obligaciones de facturación (texto consolidado), artículo 6"
    publisher: "Boletín Oficial del Estado"
    url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696"
    accessed: 2026-12-17
  - title: "RFC 2606: Reserved Top Level DNS Names"
    publisher: "IETF (RFC Editor)"
    url: "https://www.rfc-editor.org/rfc/rfc2606"
    accessed: 2026-12-17
  - title: "Tesseract Open Source OCR Engine"
    publisher: "Proyecto Tesseract (GitHub)"
    url: "https://github.com/tesseract-ocr/tesseract"
    accessed: 2026-12-17
---

Berceon Docs es la línea de Berceon que lee documentos de negocio. Hoy no es una aplicación: es un banco de pruebas. Su objetivo es medir, con un método que otra persona pueda repetir, cuánto acierta un extractor de facturas y cuándo falla.

## Qué se mide y qué no

Se mide cuántos de **8 campos** de una factura española lee bien un extractor automático, y si marca para revisar lo que no tiene claro.

- Las facturas son **inventadas**, generadas por programa. No se ha usado ninguna factura real.
- Por eso las cifras **no predicen** lo que pasará con facturas reales, que tienen maquetaciones, calidades y errores que este banco no contiene.
- No se mide el tiempo que tarda una persona en corregir, ni las líneas de detalle, los vencimientos o la forma de pago.

## Los ocho campos

NIF del emisor, razón social del emisor, NIF del destinatario, número de factura, fecha de expedición, base imponible, cuota de IVA e importe total.

El artículo 6.1 del Reglamento de facturación exige, entre otros datos, el número y la serie, la fecha de expedición, la razón social y el NIF de quien emite, los datos para determinar la base imponible y la cuota repercutida por separado. El NIF del destinatario solo es obligatorio en algunos supuestos [1]. El importe total se añade porque es la cifra con la que se concilia un pago.

Cada campo se compara **exactamente**, tras normalizar la escritura: el NIF sin guiones ni prefijo de país, la razón social sin tildes y con la forma societaria unificada («S. L.» y «SL» cuentan igual), la fecha en formato AAAA-MM-DD y los importes con dos decimales.

## Las facturas

| Aspecto | Decisión |
| --- | --- |
| Cantidad | 50 facturas de una página por conjunto |
| Formatos | 30 PDF con texto, 10 PDF escaneados (sin capa de texto) y 10 fotografías simuladas, con perspectiva, giro, sombra y desenfoque |
| Diseños | 5 plantillas propias, con etiquetas distintas («NIF», «CIF», «Total», «Importe total»…) |
| Dificultades | De 0 a 2 por factura: varios tipos de IVA, retención, rectificativas con importes negativos, fechas en formato largo, varias fechas en la página, números de factura con barras, emisor y destinatario en posiciones invertidas, importes sin separador de miles, razones sociales en dos líneas y texto pequeño |
| Repetibilidad | El mismo número de semilla produce las mismas facturas, byte a byte |

Para que ninguna pueda confundirse con una factura real, todas las razones sociales llevan la palabra «Ejemplo», todos los NIF e IBAN fallan su dígito de control a propósito, los correos usan dominios reservados para ejemplos [2] y cada página lleva la marca «DOCUMENTO FICTICIO · SIN VALOR». Unas pruebas automáticas lo comprueban en cada conjunto.

## El extractor medido

Todo es local, de código abierto y sin servicios de pago:

1. Si el PDF tiene texto, se lee directamente.
2. Si no lo tiene, o es una foto, se recorta la hoja, se corrige la perspectiva, se iguala la luz, se endereza y se pasa por el reconocimiento de caracteres de Tesseract en español [3].
3. Unas reglas propias localizan cada campo por sus etiquetas, su forma y su posición.
4. Se cruzan los datos: base más cuota, menos la retención si la hay, debe dar el total.
5. Cada campo sale con un valor, una puntuación de confianza y un estado: **leído** o **revisar**, con el motivo.

## Qué contamos

| Indicador | Qué responde |
| --- | --- |
| Precisión por campo y formato | ¿Cuánto acierta? |
| Facturas con los 8 campos correctos | ¿Cuántas no necesitarían ninguna corrección? |
| **Errores graves** | ¿Cuántas veces da por bueno un dato mal leído? Se listan uno a uno |
| Detección de errores | Cuando se equivoca, ¿lo manda a revisar? |
| Carga de revisión | ¿Qué parte de los datos acaba mirando una persona? |

Cada porcentaje se publica con su recuento y con un intervalo de confianza al 95 % (de Wilson). Con 50 facturas, y solo 10 por formato en imagen y foto, los intervalos son anchos: sirven para ver fallos sistemáticos, no diferencias pequeñas.

## Sin ajustar sobre el examen

El error más fácil en una medición así es ajustar las reglas mirando los mismos documentos con los que luego se mide. Para evitarlo, separamos los conjuntos:

- Con dos conjuntos **de desarrollo** se escribieron las reglas y se eligió el umbral de confianza.
- La versión 0.1 se midió sobre un conjunto que no se había usado para ajustar. Después se miraron sus errores para decidir la 0.2, así que ese conjunto ya no cuenta como limpio.
- La versión 0.2 se midió sobre un conjunto **reservado**, que no se generó hasta el momento de medir.

El umbral entre «leído» y «revisar» se fijó con una regla decidida antes de ver los datos: el más bajo que dejara el mínimo de errores graves en los conjuntos de desarrollo. Salió 0,85.

## Resultados

Medidos el 17 de diciembre de 2026, sobre facturas inventadas.

| Versión | Facturas con los 8 campos correctos | Errores graves | Datos enviados a revisión |
| --- | --- | --- | --- |
| 0.1 | 34 de 50 (intervalo 54–79 %) | 11 | 17 % |
| 0.2, conjunto reservado | 38 de 50 (intervalo 63–86 %) | 0 | 19,5 % |

- Con **PDF con texto**, las 30 facturas de cada medición salen con los 8 campos correctos. Es lo esperable con plantillas conocidas; con diseños nuevos fallará hasta que haya reglas para ellos.
- Las **fotografías** y los **escaneados** concentran los fallos: en la versión 0.2, entre el 60 % y el 100 % de acierto según el campo, con 10 documentos de cada tipo.
- La mejora clara de la 0.2 está en los **errores graves**: pasan de 11 a 0. Lo que no sabe leer, ahora lo manda a revisar. Que sean 0 en este conjunto es una comprobación, no una garantía.
- La subida de 34 a 38 facturas perfectas **no es concluyente**: los intervalos se solapan y son conjuntos distintos.

## Lo que estas cifras no dicen

- Cómo funcionará con facturas reales. Eso exige otra medición, con documentos reales y permiso para usarlos.
- Si un modelo de IA alojado lo haría mejor. No lo hemos medido: cuesta dinero y requiere decidir un tope de gasto antes de empezar.
- Cuánto tiempo ahorra. Sin cronometrar a personas corrigiendo, cualquier cifra de ahorro sería inventada.

El banco se repite con cada versión. El código no es público todavía; quien quiera repetir la medición puede escribir desde la página de contacto.

*Medición y texto preparados con asistencia de IA (Claude Code), con las decisiones de método tomadas antes de ver los resultados.*
