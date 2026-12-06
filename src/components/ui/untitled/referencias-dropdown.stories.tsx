/* Referencias (Untitled): todas las variantes gratuitas de dropdown (account, avatar y simple) en una sola vista, con datos inventados. */
import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { DropdownButtonSimple } from './dropdown-button-simple'
import { DropdownIconSimple } from './dropdown-icon-simple'
import { DropdownContextMenuSimple } from './dropdown-context-menu-simple'
import { DropdownSearchSimple } from './dropdown-search-simple'
import { DropdownButtonLink } from './dropdown-button-link'
import { DropdownAvatar } from './dropdown-avatar'
import { DropdownAccountButton } from './dropdown-account-button'
import { accionesEjemplo, cuentasEjemplo } from './ejemplos-navegacion'
import { DropdownAccountCardXS } from './dropdown-account-card-xs'
import { DropdownAccountCardSM } from './dropdown-account-card-sm'
import { DropdownAccountCardMD } from './dropdown-account-card-md'
import { DropdownAccountBreadcrumb } from './dropdown-account-breadcrumb'

const meta = preview.meta({
  title: 'Referencias (Untitled)/Dropdown',
  parameters: { layout: 'padded' },
})

const Caso = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <section aria-label={titulo} className="flex flex-col gap-3 rounded-xl border border-secondary p-4">
    <h2 className="text-sm font-semibold text-(color:--color-text-primary)">{titulo}</h2>
    <div>{children}</div>
  </section>
)

const Todas = () => (
  <div className="grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <Caso titulo="Botón simple"><DropdownButtonSimple /></Caso>
    <Caso titulo="Botón de ícono"><DropdownIconSimple /></Caso>
    <Caso titulo="Con buscador"><DropdownSearchSimple /></Caso>
    <Caso titulo="Botón de enlace"><DropdownButtonLink /></Caso>
    <Caso titulo="Menú contextual"><DropdownContextMenuSimple /></Caso>
    <Caso titulo="Avatar"><DropdownAvatar /></Caso>
    <Caso titulo="Cuenta con botón"><DropdownAccountButton items={cuentasEjemplo} acciones={accionesEjemplo()} /></Caso>
    <Caso titulo="Cuenta, tarjeta XS"><DropdownAccountCardXS /></Caso>
    <Caso titulo="Cuenta, tarjeta SM"><DropdownAccountCardSM /></Caso>
    <Caso titulo="Cuenta, tarjeta MD"><DropdownAccountCardMD /></Caso>
    <Caso titulo="Cuenta con migas"><DropdownAccountBreadcrumb /></Caso>
  </div>
)

export const TodasLasVariantes = meta.story({
  render: () => <Todas />,
  play: async ({ canvasElement }) => {
    const disparador = within(canvasElement).getAllByRole('button', { name: 'Cuenta' })[0]
    await userEvent.click(disparador)
    const menu = await within(document.body).findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())
  },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Todas /> })
export const Movil320 = meta.story({ globals: { viewport: { value: 'mobile1', isRotated: false } }, render: () => <Todas /> })
