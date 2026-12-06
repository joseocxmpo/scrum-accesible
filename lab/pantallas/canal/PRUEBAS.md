# Pruebas manuales del canal del equipo

Eran pruebas de interacción de las stories (ya borradas de Storybook). Hay que repetirlas a mano, o volverlas pruebas automáticas, cuando dev replique el canal en limpio en el sitio. URLs del lab: `/canal?rol=po|dev|sm&escenario=...`.

## Sin cuenta (`/canal`)
- [ ] Se ve el aviso "Estás viendo una demo".
- [ ] "Mi rol" y "Pendiente de mí" están deshabilitados; no hay botón "Aprobar".
- [ ] Aparece "Entra para decidir si es de tu rol" en las publicaciones.

## Product Owner (`?rol=po`)
- [ ] Hay botones "Aprobar" y textos "Esperando a Developers".
- [ ] Enfocar un "Aprobar" y pulsar Enter: baja en uno el número de botones, se anuncia "Aprobado" (región de estado) y aparece una sola insignia "Aprobado".

## Developers (`?rol=dev`)
- [ ] Desde la barra lateral, abrir "Subtareas de verificación": el título es "Sprint 4 › Sprint Planning" y hay una sola publicación.
- [ ] "Ver todo el canal" regresa a "Sprint 4" con varias publicaciones.
- [ ] Hilo abierto (`escenario=hilo`): escribir en "Responder en el hilo", pulsar "Responder" y ver la respuesta publicada.

## Scrum Master (`?rol=sm`)
- [ ] Hay "Aprobar" y el texto "Como Scrum Master puedes decidir...".

## Filtro (`?rol=po&escenario=pendiente`)
- [ ] "Pendiente de mí" marcado; cada publicación mostrada tiene "Aprobar".
- [ ] Con el foco en el filtro, la flecha izquierda mueve el foco a "Mi rol", Espacio lo selecciona; otra vez flecha izquierda y Espacio llega a "Todo".
- [ ] Sin resultados: con `?rol=sm`, aprobar todo lo pendiente muestra "Nada pendiente de ti en este Sprint."

## Panel del marco
- [ ] `?escenario=panel`: diálogo "Práctica P01" con "Hueco de evidencia" y "Qué se hace"; Esc lo cierra.
- [ ] Teclado: enfocar un chip "P01", Enter abre el panel y el foco entra en él; Esc cierra y el foco vuelve al chip.

## Sprint cerrado (`?escenario=sprint-cerrado`)
- [ ] Se lee "Sprint cerrado: solo lectura."; no hay "Aprobar" ni el campo "Mensaje para tu agente"; hay varias insignias "Aprobado".

## Entrar (`/canal-entrar`)
- [ ] Escribir un nombre inventado, elegir "Developers" con el teclado (foco + Espacio), pulsar "Entrar": el diálogo se cierra y se ve el nombre y el rol.

## Móvil (320 px de ancho de ventana)
- [ ] No hay navegación fija; el botón "Abrir navegación" abre el panel "Navegación del canal".
- [ ] Esc cierra el panel y el foco vuelve al botón.
- [ ] Elegir un hilo desde el panel: el panel se cierra y el foco queda en el título del hilo (WCAG 2.4.3).
- [ ] Sin desplazamiento horizontal de la página (reflow).

## Tema oscuro
- [ ] `?tema=oscuro`: revisar contraste y foco visible en lista, panel y diálogo.
