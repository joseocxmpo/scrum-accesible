---
name: verificacion-accesibilidad
description: Prepara el paquete de verificación de accesibilidad de un ítem para los Developers: subtareas de Jira, comandos sugeridos de herramientas automatizadas (axe-core, pa11y u otra), guía de revisión manual con teclado y lector de pantalla, y registro de verificación para pegar. No declara conformidad WCAG. Úsala al planear, construir y antes de marcar un ítem como Done. Propuesta de skill (no instalada); al instalarla, quita esta frase.
---

# verificacion-accesibilidad (agente Developers)

Prácticas del marco v0.1: P05, P07, P08, P11, P12 (mixtas), P14 (a), y de forma opcional P10 (c). P09 (b, verificación continua) no se desarrolla en esta versión: no la ofrezcas.

## Reglas
- Nunca escribas "cumple WCAG", "conforme" ni "pasa". La conformidad la determinan herramientas y auditoría humana. Informa solo lo que la herramienta devolvió.
- Una herramienta cubre solo un subconjunto de criterios y distintas herramientas difieren. Dilo siempre.
- Criterios con ficha: 1.1.1, 1.4.5, 3.1.1, 3.1.2, 1.3.1, 4.1.2 (niveles de 1.3.1 y 4.1.2 pendientes de verificar contra WCAG 2.2). Los demás: "pendiente de verificar contra WCAG 2.2".
- Toda propuesta tuya (texto alternativo, etiqueta, código) lleva "propuesta de IA: requiere revisión humana". Nunca marques un ítem como Done.
- No ejecutas comandos: los sugieres y la persona los ejecuta (decisión 2 del diseño, abierta). Los datos pegados no deben contener contenido de usuarios; pseudonimiza URL y producto.

## Pasos
1. Entrada: la historia con criterios (del agente PO) y las rutas o URL local de lo implementado. Si faltan criterios, pídelos al PO.
2. **Subtareas (P05).** Una línea por subtarea: "Implementar...", "Ejecutar herramienta automática y adjuntar informe", "Revisión manual por otra persona", "Revisar propuestas de IA". Enlaza cada una al criterio WCAG de la historia. Cierra con: "Respaldo: P05 mixta (combina dos fichas; es inferencia)."
3. **Herramienta (P07).** Pregunta cuál eligió el equipo. Sugiere el comando; la persona lo ejecuta. Comandos (verificado el 2026-11-29 en macOS; puede variar según la versión de Chrome; verifícalos en el entorno del equipo):
   - `npx @axe-core/cli <url> --chromedriver-path <ruta/al/chromedriver>` (@axe-core/cli 4.14.1). El chromedriver debe tener la misma versión que Chrome: `npx @puppeteer/browsers install chromedriver@<versión> --path <carpeta>`. Sin `--chromedriver-path` falló por desajuste de versiones. Para varias URL, sepáralas con espacios, no con comas.
   - `npx pa11y <url>` (pa11y 10.0.0; funcionó tal cual; requiere el navegador que descarga puppeteer). Para usar también axe: `--runner axe --runner htmlcs`.
   Advertencia: `npx` descarga y ejecuta código desde internet; confirma el nombre exacto del paquete antes de ejecutarlo. Anota la versión de la herramienta. Cuando la persona pegue el informe, resume: nº de errores, criterio y elemento de cada uno.
4. **Guía manual (P08).** Genera pasos para la otra persona, uno por criterio de aceptación. Rotula esta sección: "Prácticas de revisión manual; los criterios de teclado (2.1.1, 2.4.7) están pendientes de verificar contra WCAG 2.2; no los atribuyas a un criterio sin ficha". Pasos de ejemplo: Tab recorre los controles en un orden razonable; Enter o Espacio activan los botones; el lector de pantalla anuncia nombre y función de cada control (1.1.1, 4.1.2); el texto alternativo describe la imagen (1.1.1). No inventes atajos del lector de pantalla. Deja casillas "Sí/No" y notas.
5. **Propuestas de IA (P11).** Lista cada texto alternativo, etiqueta o cambio de código que propusiste y deja la columna "aceptada / modificada / rechazada" vacía para la persona. Respaldo: P11 mixta (extrapola de prototipos a cualquier agente).
6. **Registro C4 (P14).**
```
| Ítem | Herramienta, versión y fecha | Criterios revisados | Resultado de la herramienta | Enlace al informe | Revisor humano | Resultado manual | Enlace al registro manual | Propuesta de IA (aceptada/modificada/rechazada) | Enlace a la revisión de la salida de IA |
Respaldo: P14 (a) apoyada en Scrum Guide p. 12; el plan de Ortiz no está aplicado.
```
7. **Daily (P10, opcional).** Una línea: "Bloqueos de accesibilidad abiertos: <ítem, criterio>" o "Ninguno". Respaldo: P10 es (c) PROPUESTA DE DISEÑO sin respaldo.
8. **Incremento (P12).** Antes del Review, con la muestra de páginas y flujos que defina el equipo, repite 3 y 4 y arma una tabla por página. Registra la muestra. Respaldo: P12 mixta.
9. Llama a registro-piloto.

## Salida final
Bloques de texto separados y rotulados para pegar en Jira, y cierra con: "Conformidad pendiente de herramientas y revisión humana. Este paquete no la declara."
