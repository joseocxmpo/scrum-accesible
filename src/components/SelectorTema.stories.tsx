import preview from '../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { ProveedorTema } from '@/lib/tema'
import { SelectorTema } from './SelectorTema'

// ProveedorTema guarda la elección en localStorage y aplica la clase "dark" en <html>,
// como en el sitio. El menú se abre en un portal: se consulta en document.body.
const meta = preview.meta({
  title: 'Sitio/SelectorTema',
  component: SelectorTema,
  decorators: [
    (Story) => (
      <ProveedorTema>
        <div className="p-4">
          <Story />
        </div>
      </ProveedorTema>
    ),
  ],
  beforeEach: () => {
    try {
      localStorage.removeItem('tema')
    } catch {
      /* sin almacenamiento */
    }
  },
})

const abrirConTeclado = async (canvasElement: HTMLElement) => {
  const boton = within(canvasElement).getByRole('button', { name: /Tema:/ })
  boton.focus()
  await userEvent.keyboard('{Enter}')
  const menu = await within(document.body).findByRole('menu')
  // Espera a que Radix mueva el foco dentro del menú (y termine la animación de entrada).
  await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true))
  await waitFor(() => expect(menu).toBeVisible())
  return { boton, menu }
}

export const Cerrado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button', { name: 'Tema: Sistema' })).toBeVisible()
  },
})

export const MenuAbiertoConTeclado = meta.story({
  play: async ({ canvasElement }) => {
    const { menu } = await abrirConTeclado(canvasElement)
    await expect(menu).toBeVisible()
    await expect(within(menu).getAllByRole('menuitemradio')).toHaveLength(3)
  },
})

/** Navega con flechas hasta la opción pedida y la elige con Enter. */
const elegir = async (menu: HTMLElement, nombre: RegExp) => {
  const opcion = within(menu).getByRole('menuitemradio', { name: nombre })
  for (let i = 0; i < 4 && document.activeElement !== opcion; i++) {
    await userEvent.keyboard('{ArrowDown}')
  }
  await expect(opcion).toHaveFocus()
  await userEvent.keyboard('{Enter}')
}

export const ElegirOscuroConTeclado = meta.story({
  play: async ({ canvasElement }) => {
    const { boton, menu } = await abrirConTeclado(canvasElement)
    await elegir(menu, /^Oscuro/)
    await waitFor(() => expect(boton).toHaveTextContent('Tema: Oscuro'))
    await expect(document.documentElement).toHaveClass('dark')
  },
})

export const ElegirClaroConTeclado = meta.story({
  play: async ({ canvasElement }) => {
    const { boton, menu } = await abrirConTeclado(canvasElement)
    await elegir(menu, /^Claro/)
    await waitFor(() => expect(boton).toHaveTextContent('Tema: Claro'))
    await expect(document.documentElement).not.toHaveClass('dark')
  },
})

export const ElegirSistemaConTeclado = meta.story({
  play: async ({ canvasElement }) => {
    const { boton, menu } = await abrirConTeclado(canvasElement)
    await elegir(menu, /^Claro/)
    await waitFor(() => expect(boton).toHaveTextContent('Tema: Claro'))
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())
    const otra = await abrirConTeclado(canvasElement)
    await elegir(otra.menu, /^Sistema/)
    await waitFor(() => expect(boton).toHaveTextContent('Tema: Sistema'))
  },
})

export const CerrarConEscape = meta.story({
  play: async ({ canvasElement }) => {
    const { boton } = await abrirConTeclado(canvasElement)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())
    await expect(boton).toHaveFocus()
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  play: async ({ canvasElement }) => {
    await abrirConTeclado(canvasElement)
  },
})

export const Movil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    const { menu } = await abrirConTeclado(canvasElement)
    await expect(menu).toBeVisible()
  },
})
