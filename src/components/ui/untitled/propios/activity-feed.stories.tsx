import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import { File05, Flag01 } from '@untitledui/icons'
import { Button } from '@/components/ui/untitled/button'
import { ActivityFeed, type ActivityItem } from './activity-feed'

const items: ActivityItem[] = [
  { id: '1', actor: 'Marta Ríos', avatar: { initials: 'MR' }, action: 'movió', object: 'HU-12 Filtrar tareas', time: 'hace 5 minutos', dateTime: '2026-03-02T10:25:00' },
  {
    id: '2', actor: 'Luis Peña', avatar: { initials: 'LP' }, action: 'comentó en', object: 'HU-14', time: 'hace 2 horas', dateTime: '2026-03-02T08:30:00',
    content: <blockquote className="m-0 rounded-lg border border-secondary p-3 text-sm text-(color:--color-text-tertiary)">La Definition of Done incluye la revisión con teclado.</blockquote>,
  },
  { id: '3', actor: 'Sistema', icon: Flag01, iconColor: 'success', action: 'cerró', object: 'Sprint 4', time: 'ayer', dateTime: '2026-03-01T17:00:00' },
  {
    id: '4', actor: 'Ana Soto', avatar: { initials: 'AS' }, action: 'adjuntó un archivo en', object: 'HU-09', time: 'hace 3 días', dateTime: '2026-02-27T12:00:00',
    content: <div className="flex items-center gap-2 rounded-lg border border-secondary p-3 text-sm"><File05 aria-hidden="true" className="size-5 text-fg-quaternary" />criterios-de-aceptacion.pdf</div>,
    actions: <><Button size="sm" color="secondary">Ver</Button><Button size="sm" color="tertiary">Responder</Button></>,
  },
]

const meta = preview.meta({
  title: 'Librería (propios)/ActivityFeed',
  component: ActivityFeed,
  args: { items, label: 'Actividad del equipo' },
  decorators: [(Story) => <div className="max-w-xl p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const lista = c.getByRole('list', { name: 'Actividad del equipo' })
    await expect(within(lista).getAllByRole('listitem').length).toBe(4)
  },
})
export const ConDivisores = meta.story({ args: { variant: 'dividers' } })
export const TamanoPequeno = meta.story({ args: { size: 'sm' } })
export const TamanoPequenoConDivisores = meta.story({ args: { size: 'sm', variant: 'dividers' } })
export const SoloUnEvento = meta.story({ args: { items: [items[0]] } })
export const SinContenidoOpcional = meta.story({ args: { items: [items[0], items[2]] } })
export const TextoLargo = meta.story({
  args: {
    items: [{ ...items[0], actor: 'Maria de los Angeles Fernandez-Hernandez-Castellanos', object: 'HU-12 Permitir que el Product Owner priorice historias de usuario con criterios de aceptación extensos', time: 'hace 5 minutos' }, items[1]],
  },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' } })
export const TemaOscuroConDivisores = meta.story({ globals: { tema: 'oscuro' }, args: { variant: 'dividers' } })
export const Movil320 = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
})
export const AccionesConTeclado = meta.story({
  render: function Render(args) {
    const [n, setN] = useState(0)
    return (
      <>
        <ActivityFeed {...args} items={[{ ...items[0], actions: <Button size="sm" color="secondary" onPress={() => setN(n + 1)}>Responder</Button> }]} />
        <p role="status">Respuestas: {n}</p>
      </>
    )
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('button', { name: 'Responder' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(c.getByRole('status')).toHaveTextContent('Respuestas: 1')
  },
})
