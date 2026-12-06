import preview from '../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { CanalDelEquipo } from './canal'
import type { Persona } from './tipos'

const po: Persona = { nombre: 'Marisol Ejemplo', rol: 'PO' }
const dev: Persona = { nombre: 'Tomás Ejemplo', rol: 'Developers' }
const sm: Persona = { nombre: 'Lucía Ejemplo', rol: 'SM' }

const meta = preview.meta({
  title: 'Exploración/Canal del equipo',
  component: CanalDelEquipo,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Exploración, no es una página del sitio. Los textos vienen de src/data/. La organización de cada paso del flujo en un momento del Sprint, con sus elementos de Scrum y las líneas del caso trabajado que se muestran, es de la exploración y no es contenido del marco: la autora debe aprobarla. Personas, respuestas del agente y mensajes son inventados y no se guardan.',
      },
    },
  },
  decorators: [(Story) => <main><Story /></main>],
  tags: ['exploracion'],
})

const cuerpo = () => within(document.body)

/** Sin cuenta: se ve el Sprint, pero no se decide ni se filtra por rol. */
export const DemoSinCuenta = meta.story({
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByText('Estás viendo una demo')).toBeInTheDocument()
    await expect(c.getByRole('radio', { name: 'Mi rol' })).toBeDisabled()
    await expect(c.getByRole('radio', { name: 'Pendiente de mí' })).toBeDisabled()
    await expect(c.queryByRole('button', { name: 'Aprobar' })).toBeNull()
    await expect(c.getAllByText('Entra para decidir si es de tu rol').length).toBeGreaterThan(0)
  },
})

/** El PO decide lo del PO. Aprobar se hace con el teclado (Enter sobre el botón). */
export const ComoProductOwner = meta.story({
  args: { personaInicial: po },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const antes = c.getAllByRole('button', { name: 'Aprobar' }).length
    await expect(antes).toBeGreaterThan(0)
    await expect(c.getAllByText(/Esperando a Developers/).length).toBeGreaterThan(0)
    c.getAllByRole('button', { name: 'Aprobar' })[0].focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(c.getAllByRole('button', { name: 'Aprobar' }).length).toBe(antes - 1))
    await waitFor(() => expect(c.getByRole('status')).toHaveTextContent('Aprobado'))
    await expect(c.getAllByText('Aprobado', { selector: 'span' }).length).toBe(1)
  },
})

/** Developers decide sus subtareas y registros. Abrir un hilo desde la barra lateral muestra solo esa publicación. */
export const ComoDevelopers = meta.story({
  args: { personaInicial: dev },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('button', { name: 'Aprobar' }).length).toBeGreaterThan(0)
    const nav = c.getByRole('navigation', { name: 'Canal del equipo' })
    await userEvent.click(within(nav).getByRole('button', { name: /Subtareas de verificación/ }))
    await expect(await c.findByRole('heading', { level: 1, name: /Sprint 4 › Sprint Planning/ })).toBeInTheDocument()
    await expect(c.getAllByRole('article').length).toBe(1)
    await userEvent.click(c.getByRole('button', { name: 'Ver todo el canal' }))
    await expect(await c.findByRole('heading', { level: 1, name: 'Sprint 4' })).toBeInTheDocument()
    await expect(c.getAllByRole('article').length).toBeGreaterThan(1)
  },
})

export const ComoScrumMaster = meta.story({
  args: { personaInicial: sm },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('button', { name: 'Aprobar' }).length).toBeGreaterThan(0)
    await expect(c.getByText(/Como Scrum Master puedes decidir/)).toBeInTheDocument()
  },
})

/** Filtro segmentado con flechas: la flecha mueve el foco y Espacio selecciona. */
export const PendienteDeMi = meta.story({
  args: { personaInicial: po, filtroInicial: 'pendiente' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const pendiente = c.getByRole('radio', { name: 'Pendiente de mí' })
    await expect(pendiente).toBeChecked()
    for (const b of c.getAllByRole('article')) await expect(within(b).getByRole('button', { name: 'Aprobar' })).toBeInTheDocument()
    pendiente.focus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(c.getByRole('radio', { name: 'Mi rol' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(c.getByRole('radio', { name: 'Mi rol' })).toBeChecked()
    await userEvent.keyboard('{ArrowLeft}{ }')
    await expect(c.getByRole('radio', { name: 'Todo' })).toBeChecked()
  },
})

/** Filtro activo sin resultados: el Developers ya no tiene nada pendiente tras aprobar sus publicaciones. */
export const PendienteDeMiSinResultados = meta.story({
  args: { personaInicial: sm, filtroInicial: 'pendiente' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    let botones = c.queryAllByRole('button', { name: 'Aprobar' })
    while (botones.length) {
      await userEvent.click(botones[0])
      botones = c.queryAllByRole('button', { name: 'Aprobar' })
    }
    await expect(await c.findByText('Nada pendiente de ti en este Sprint.')).toBeInTheDocument()
  },
})

export const HiloAbierto = meta.story({
  args: { personaInicial: dev, hiloInicial: 's4' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('article').length).toBe(1)
    await expect(c.getByRole('button', { name: 'Ver todo el canal' })).toBeInTheDocument()
    // Responder en el hilo
    await userEvent.type(c.getByRole('textbox', { name: /Responder en el hilo/ }), 'Lo reviso hoy')
    await userEvent.click(c.getByRole('button', { name: 'Responder' }))
    await expect(await c.findByText('Lo reviso hoy')).toBeInTheDocument()
  },
})

/** Panel del marco ya abierto (práctica de tipo hueco de evidencia: muestra el aviso). */
export const PanelDelMarcoAbierto = meta.story({
  args: { personaInicial: po, practicaInicial: 'P01' },
  play: async () => {
    const panel = await cuerpo().findByRole('dialog', { name: /Práctica P01/ })
    await expect(within(panel).getByText('Hueco de evidencia')).toBeInTheDocument()
    await expect(within(panel).getByText('Qué se hace')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(cuerpo().queryByRole('dialog')).toBeNull())
  },
})

/** Abrir con Enter sobre el chip, cerrar con Esc: el foco vuelve al chip. */
export const PanelConTeclado = meta.story({
  args: { personaInicial: po },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const chip = c.getAllByRole('button', { name: /^P01 / })[0]
    chip.focus()
    await userEvent.keyboard('{Enter}')
    const panel = await cuerpo().findByRole('dialog', { name: /Práctica P01/ })
    await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(cuerpo().queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(chip).toHaveFocus())
  },
})

export const SprintCerrado = meta.story({
  args: { personaInicial: po, vistaInicial: 's3' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByText('Sprint cerrado: solo lectura.')).toBeInTheDocument()
    await expect(c.queryByRole('button', { name: 'Aprobar' })).toBeNull()
    await expect(c.queryByRole('textbox', { name: 'Mensaje para tu agente' })).toBeNull()
    await expect(c.getAllByText('Aprobado').length).toBeGreaterThan(1)
  },
})

/** Entrada simulada con nombre inventado y rol elegido con el teclado. */
export const LoginSimulado = meta.story({
  args: { loginInicial: true },
  play: async ({ canvasElement }) => {
    const dlg = await cuerpo().findByRole('dialog', { name: 'Entrar al canal del equipo' })
    await userEvent.type(within(dlg).getByRole('textbox', { name: /Tu nombre/ }), 'Ana Ejemplo')
    const dv = within(dlg).getByRole('radio', { name: 'Developers' })
    dv.focus()
    await userEvent.keyboard(' ')
    await expect(dv).toBeChecked()
    await userEvent.click(within(dlg).getByRole('button', { name: 'Entrar' }))
    await waitFor(() => expect(cuerpo().queryByRole('dialog')).toBeNull())
    await expect(within(canvasElement).getByText('Ana Ejemplo')).toBeInTheDocument()
    await expect(within(canvasElement).getByText('Developers', { selector: 'p' })).toBeInTheDocument()
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  args: { personaInicial: po },
})

export const TemaOscuroPanelAbierto = meta.story({
  globals: { tema: 'oscuro' },
  args: { personaInicial: po, practicaInicial: 'P01' },
})

/** A 320 px la barra lateral es un panel: el botón lo abre y Esc lo cierra devolviendo el foco al botón. */
export const Movil320 = meta.story({
  args: { personaInicial: po },
  render: (args) => (
    <div className="w-80">
      <CanalDelEquipo {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.queryByRole('navigation', { name: 'Canal del equipo' })).toBeNull()
    const abrir = c.getByRole('button', { name: 'Abrir navegación' })
    await userEvent.click(abrir)
    const dlg = await cuerpo().findByRole('dialog', { name: 'Navegación del canal' })
    await expect(within(dlg).getByRole('navigation', { name: 'Canal del equipo' })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(cuerpo().queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(abrir).toHaveFocus())
    // Elegir un hilo desde el menú: al cerrarse, el foco debe quedar en el título del hilo (2.4.3).
    await userEvent.click(abrir)
    const menu = await cuerpo().findByRole('dialog', { name: 'Navegación del canal' })
    await userEvent.click(within(menu).getByRole('button', { name: /Subtareas de verificación/ }))
    await waitFor(() => expect(cuerpo().queryByRole('dialog')).toBeNull(), { timeout: 3000 })
    const titulo = await c.findByRole('heading', { level: 1, name: /Sprint 4 › Sprint Planning/ })
    await waitFor(() => expect(titulo).toHaveFocus(), { timeout: 3000 })
  },
})

export const Movil320MenuAbierto = meta.story({
  args: { personaInicial: po, menuInicial: true },
  render: (args) => (
    <div className="w-80">
      <CanalDelEquipo {...args} />
    </div>
  ),
})
