import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Dropdown } from './dropdown'
import { Button } from './button'
import { DropdownButtonSimple } from './dropdown-button-simple'
import { DropdownIconSimple } from './dropdown-icon-simple'
import { DropdownContextMenuSimple } from './dropdown-context-menu-simple'
import { DropdownSearchSimple } from './dropdown-search-simple'
import { DropdownButtonLink } from './dropdown-button-link'
import { DropdownAvatar } from './dropdown-avatar'
import { DropdownAccountButton } from './dropdown-account-button'
import { DropdownAccountCardXS } from './dropdown-account-card-xs'
import { DropdownAccountCardSM } from './dropdown-account-card-sm'
import { DropdownAccountCardMD } from './dropdown-account-card-md'
import { DropdownAccountBreadcrumb } from './dropdown-account-breadcrumb'
import { accionesEjemplo, cuentasEjemplo } from './ejemplos-navegacion'

const meta = preview.meta({
  title: 'Librería (Untitled)/Dropdown',
  component: Dropdown.Root,
  parameters: { layout: 'centered' },
  decorators: [(Story) => <div className="flex min-h-[28rem] min-w-[24rem] items-start justify-center p-8"><Story /></div>],
})

/** Abre con teclado (Enter), recorre con flechas y cierra con Escape; el foco vuelve al botón. */
const abrirYCerrar = (nombre: string | RegExp, elemento = 'button') =>
  async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const disparador = within(canvasElement).getByRole(elemento as 'button', { name: nombre })
    disparador.focus()
    await userEvent.keyboard('{Enter}')
    const menu = await within(document.body).findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.keyboard('{ArrowDown}')
    await expect([...within(menu).queryAllByRole('menuitem'), ...within(menu).queryAllByRole('menuitemradio')].some((i) => i === document.activeElement)).toBe(true)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())
    await expect(disparador).toHaveFocus()
  }

export const BotonSimple = meta.story({ render: () => <DropdownButtonSimple />, play: abrirYCerrar('Cuenta') })
export const IconoSimple = meta.story({ render: () => <DropdownIconSimple />, play: abrirYCerrar('Abrir el menú') })
/** Los elementos son casillas (menuitemcheckbox) y el foco empieza en el campo de búsqueda. */
export const ConBuscador = meta.story({
  render: () => <DropdownSearchSimple />,
  play: async ({ canvasElement }) => {
    const disparador = within(canvasElement).getByRole('button', { name: 'Administrar acceso' })
    disparador.focus()
    await userEvent.keyboard('{Enter}')
    const cuerpo = within(document.body)
    await waitFor(() => expect(cuerpo.getAllByRole('menuitemcheckbox').length).toBeGreaterThan(3))
    // Escape dentro del campo de búsqueda no cierra el menú (observado en esta prueba): se cierra con clic fuera.
    await userEvent.click(document.body)
    await waitFor(() => expect(cuerpo.queryByRole('menu')).toBeNull())
  },
})
export const BotonEnlace = meta.story({ render: () => <DropdownButtonLink /> })
export const Avatar = meta.story({ render: () => <DropdownAvatar /> })
export const CuentaBoton = meta.story({
  render: () => <DropdownAccountButton items={cuentasEjemplo} acciones={accionesEjemplo()} />,
  play: abrirYCerrar('Cuenta'),
})
export const CuentaBotonSinCuentas = meta.story({
  render: () => <DropdownAccountButton acciones={accionesEjemplo()} />,
  play: abrirYCerrar('Cuenta'),
})
export const CuentaAvatar = meta.story({
  render: () => <DropdownAccountButton variante="avatar" items={cuentasEjemplo} acciones={accionesEjemplo()} />,
  play: abrirYCerrar(/Menú de la cuenta de Ana Torres/),
})
export const CuentaBotonTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => <DropdownAccountButton items={cuentasEjemplo} acciones={accionesEjemplo()} />,
})
export const CuentaTarjetaXS = meta.story({ render: () => <DropdownAccountCardXS /> })
export const CuentaTarjetaSM = meta.story({ render: () => <DropdownAccountCardSM /> })
export const CuentaTarjetaMD = meta.story({ render: () => <DropdownAccountCardMD /> })
export const CuentaMigas = meta.story({ render: () => <DropdownAccountBreadcrumb /> })

/** Se abre con clic derecho; con teclado, con la tecla de menú contextual o Mayús+F10. */
export const MenuContextual = meta.story({
  render: () => <DropdownContextMenuSimple />,
  play: async ({ canvasElement }) => {
    const zona = within(canvasElement).getByRole('button')
    await userEvent.pointer({ keys: '[MouseRight]', target: zona })
    const menu = await within(document.body).findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())
  },
})

/** Elementos deshabilitados, con ícono, con atajo y submenú armados a mano con la pieza base. */
export const ElementosDeshabilitados = meta.story({
  render: () => (
    <Dropdown.Root>
      <Button color="secondary" size="sm">Acciones</Button>
      <Dropdown.Popover className="w-54">
        <Dropdown.Menu disabledKeys={['archivar']}>
          <Dropdown.Item id="editar" addon="⌘E">Editar</Dropdown.Item>
          <Dropdown.Item id="archivar">Archivar (deshabilitado)</Dropdown.Item>
          <Dropdown.Item id="textolargo">Un nombre de acción larguísimo que no cabe en el menú</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Acciones' }))
    const menu = await within(document.body).findByRole('menu')
    await expect(within(menu).getByRole('menuitem', { name: /Archivar/ })).toHaveAttribute('aria-disabled', 'true')
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <div className="flex gap-4">
      <DropdownButtonSimple />
      <DropdownAvatar />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Cuenta' }))
    const menu = await within(document.body).findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
  },
})
