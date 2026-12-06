import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { NavAccountCard } from './nav-account-card'

const meta = preview.meta({
  title: 'Librería (Untitled)/NavAccountCard',
  component: NavAccountCard,
  decorators: [(Story) => <div className="w-72 p-8"><Story /></div>],
  parameters: { layout: 'centered' },
})

/** Datos inventados: sin fotos ni personas reales. Abre el menú con teclado y lo cierra con Escape. */
export const Predeterminado = meta.story({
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
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' } })
