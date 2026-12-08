import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Breadcrumbs, type BreadcrumbItem } from './breadcrumbs'

const ruta: BreadcrumbItem[] = [
  { id: 'i', label: 'Inicio', href: '#inicio' },
  { id: 'm', label: 'Marco', href: '#marco' },
  { id: 'r', label: 'Roles', href: '#roles' },
  { id: 'p', label: 'Product Owner' },
]

const meta = preview.meta({
  title: 'Librería (propios)/Breadcrumbs',
  component: Breadcrumbs,
  args: { items: ruta },
  decorators: [(Story) => <div className="p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const nav = within(canvasElement).getByRole('navigation', { name: 'Ruta' })
    const actual = within(nav).getByText('Product Owner')
    await expect(actual).toHaveAttribute('aria-current', 'page')
    await expect(within(nav).getAllByRole('link').length).toBe(3)
  },
})
export const SeparadorBarra = meta.story({ args: { separator: 'barra' } })
export const ConFondo = meta.story({ args: { variant: 'fondo' } })
export const ConFondoYBarra = meta.story({ args: { variant: 'fondo', separator: 'barra' } })
export const DosNiveles = meta.story({ args: { items: ruta.slice(2) } })
export const FocoConTeclado = meta.story({
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('link', { name: 'Inicio' })).toHaveFocus()
    await userEvent.tab()
    await expect(c.getByRole('link', { name: 'Marco' })).toHaveFocus()
  },
})
export const Hover = meta.story({
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('link', { name: 'Marco' }))
  },
})
export const TextoLargo = meta.story({
  args: {
    items: [
      ...ruta.slice(0, 3),
      { id: 'p', label: 'Historia de usuario con un título larguísimo sobre la Definition of Done y los criterios de aceptación del Sprint' },
    ],
  },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { variant: 'fondo' } })
/** En 320 px (ancho del contenedor) con más de 3 niveles se colapsa; el botón "…" muestra toda la ruta. */
export const Movil320 = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const boton = c.getByRole('button', { name: 'Mostrar toda la ruta' })
    await expect(c.queryByRole('link', { name: 'Marco' })).toBeNull()
    await userEvent.click(boton)
    await expect(c.getByRole('link', { name: 'Marco' })).toBeVisible()
    await expect(c.queryByRole('button', { name: 'Mostrar toda la ruta' })).toBeNull()
  },
})
export const Movil320ConFondo = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  args: { variant: 'fondo' },
})
