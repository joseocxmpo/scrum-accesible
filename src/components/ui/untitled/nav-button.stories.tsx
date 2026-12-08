import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Bell01, Settings01 } from '@untitledui/icons'
import { NavButton } from './nav-button'

const meta = preview.meta({
  title: 'Librería (Untitled)/NavButton',
  component: NavButton,
  args: { icon: Settings01, label: 'Configuración', href: '#configuracion', tooltipPlacement: 'bottom' },
  decorators: [(Story) => <nav aria-label="Acciones" className="p-16"><Story /></nav>],
})

export const SoloIcono = meta.story({
  play: async ({ canvasElement }) => {
    const enlace = within(canvasElement).getByRole('link', { name: 'Configuración' })
    await userEvent.tab()
    await expect(enlace).toHaveFocus()
    await waitFor(() => expect(within(document.body).getByRole('tooltip')).toBeVisible())
  },
})
export const PaginaActual = meta.story({
  args: { current: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Configuración' })).toHaveAttribute('aria-current', 'page')
  },
})
export const ConTexto = meta.story({ args: { icon: Bell01, label: undefined, children: 'Notificaciones' } })
export const ConTextoPaginaActual = meta.story({ args: { icon: undefined, label: undefined, children: 'Notificaciones', current: true } })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { current: true } })
