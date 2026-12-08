import preview from '../../../../.storybook/preview'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { NavAccountCard } from './nav-account-card'
import { accionesEjemplo, cuentasEjemplo } from './ejemplos-navegacion'

const meta = preview.meta({
  title: 'Librería (Untitled)/NavAccountCard',
  component: NavAccountCard,
  decorators: [(Story) => <div className="w-72 p-8"><Story /></div>],
  parameters: { layout: 'centered' },
})

/** Datos inventados: sin fotos ni personas reales. Abre el menú con teclado y lo cierra con Escape. */
export const Predeterminado = meta.story({
  args: { items: cuentasEjemplo, acciones: accionesEjemplo() },
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Menú de la cuenta' })
    boton.focus()
    await expect(boton).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(within(document.body).getByRole('dialog')).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull())
  },
})
export const TemaOscuro = meta.story({ args: { items: cuentasEjemplo, acciones: accionesEjemplo() }, globals: { tema: 'oscuro' } })

/** Elegir otra cuenta cambia la tarjeta, avisa con onSelect y cierra el menú. */
export const CambiarDeCuenta = meta.story({
  args: { items: cuentasEjemplo, selectedId: undefined, onSelect: fn() },
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByRole('button', { name: 'Menú de la cuenta' }))
    const dialogo = await within(document.body).findByRole('dialog')
    await userEvent.click(within(dialogo).getByRole('button', { name: /Mateo Vargas/ }))
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull())
    await expect(args.onSelect).toHaveBeenCalledWith('mateo')
    await expect(c.getByText('Mateo Vargas')).toBeVisible()
  },
})

/** Una acción llama a su onAction y cierra el menú; por teclado se llega con Tab. */
export const ConAcciones = meta.story({
  args: { items: cuentasEjemplo, acciones: [{ id: 'salir', label: 'Cerrar sesión', onAction: fn() }] },
  play: async ({ canvasElement, args }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Menú de la cuenta' })
    boton.focus()
    await userEvent.keyboard('{Enter}')
    const dialogo = await within(document.body).findByRole('dialog')
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Cerrar sesión' }))
    await expect(args.acciones?.[0].onAction).toHaveBeenCalled()
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull())
  },
})

export const SoloAcciones = meta.story({
  args: { items: [cuentasEjemplo[0]], acciones: accionesEjemplo() },
})

export const SinCuentas = meta.story({
  render: () => <p className="text-sm text-tertiary">Sin cuentas, la tarjeta no se dibuja.</p>,
})

/** Texto largo: el nombre y el detalle se recortan sin romper la tarjeta. */
export const TextoLargo = meta.story({
  args: {
    items: [{ id: 'x', nombre: 'Nombre de cuenta extraordinariamente largo para probar desborde', detalle: 'correo.muy.largo.de.prueba@ejemplo.test', iniciales: 'NL' }],
  },
})
