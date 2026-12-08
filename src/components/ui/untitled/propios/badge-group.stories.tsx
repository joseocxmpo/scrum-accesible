import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Bell01 } from '@untitledui/icons'
import { BadgeGroup } from './badge-group'

const colores = ['brand', 'gray', 'error', 'warning', 'success'] as const

const meta = preview.meta({
  title: 'Librería (propios)/BadgeGroup',
  component: BadgeGroup,
  args: { addon: 'Nuevo', children: '8 pendientes' },
  decorators: [(Story) => <div className="p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('8 pendientes')).toBeVisible()
  },
})
export const TodosLosColoresYTamanos = meta.story({
  render: (args) => (
    <div className="flex flex-col items-start gap-4">
      {(['md', 'lg'] as const).map((size) => colores.map((color) => <BadgeGroup key={size + color} {...args} size={size} color={color} />))}
    </div>
  ),
})
export const InsigniaAlFinal = meta.story({ args: { addonPosition: 'despues' } })
export const ConIcono = meta.story({ args: { icon: Bell01 } })
export const ComoEnlace = meta.story({
  args: { href: '#sprint' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('link')).toHaveFocus()
  },
})
export const Hover = meta.story({
  args: { href: '#sprint' },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('link'))
  },
})
export const ComoBoton = meta.story({
  args: { onPress: () => {}, color: 'warning', addon: 'Atención', children: '3 historias sin criterios' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('button')).toHaveFocus()
    await userEvent.keyboard('{Enter}')
  },
})
export const TextoLargo = meta.story({
  args: { href: '#x', addon: 'Nuevo', children: 'Hay muchas historias de usuario pendientes de revisión por parte del Product Owner en este Sprint' },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: TodosLosColoresYTamanos.input.render })
export const Movil320 = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  args: { size: 'lg', href: '#sprint' },
})
