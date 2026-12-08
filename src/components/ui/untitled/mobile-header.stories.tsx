import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { MobileNavigationHeader } from './mobile-header'
import { NavList } from './nav-list'
import { navItemsSimple } from './ejemplos-navegacion'
import { MarcoApp } from './ayudas-stories'

const meta = preview.meta({
  title: 'Librería (Untitled)/MobileNavigationHeader',
  component: MobileNavigationHeader,
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  decorators: [(Story) => <MarcoApp alto={320}><Story /></MarcoApp>],
  render: () => (
    <MobileNavigationHeader>
      <div className="h-full bg-(color:--color-bg-primary) pt-4">
        <NavList activeUrl="/tareas" items={navItemsSimple} />
      </div>
    </MobileNavigationHeader>
  ),
})

/** Menos de 1024 px. El botón abre un diálogo modal; Escape lo cierra y devuelve el foco al botón. */
export const Movil320 = meta.story({
  play: async ({ canvasElement }) => {
    const abrir = within(canvasElement).getByRole('button', { name: 'Abrir el menú de navegación' })
    await userEvent.click(abrir)
    await waitFor(() => expect(within(document.body).getByRole('dialog')).toBeInTheDocument())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull())
    await expect(abrir).toHaveFocus()
  },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' } })
