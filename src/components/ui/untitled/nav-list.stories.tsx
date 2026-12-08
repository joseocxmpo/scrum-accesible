import { useState, type ComponentProps } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { RouterProvider } from 'react-aria-components'
import { Calendar, Home01 } from '@untitledui/icons'
import { NavList } from './nav-list'
import type { NavItemDividerType, NavItemType } from './nav-config'

const items: (NavItemType | NavItemDividerType)[] = [
  { label: 'Resumen', href: '#resumen', icon: Home01 },
  { divider: true },
  {
    label: 'Sprint 1',
    icon: Calendar,
    href: '#sprint-1',
    badge: 2,
    items: [
      { label: 'Planeación', href: '#s1-planeacion' },
      { label: 'Refinamiento del backlog', href: '#s1-refinamiento', badge: 1 },
    ],
  },
  {
    label: 'Sprint 2',
    icon: Calendar,
    href: '#sprint-2',
    items: [{ label: 'Planeación', href: '#s2-planeacion' }],
  },
]

/** Simula el enrutador: React Aria llama a navigate con el href del enlace pulsado. */
function NavegacionInteractiva(args: ComponentProps<typeof NavList>) {
  const [url, setUrl] = useState('#resumen')
  return (
    <RouterProvider navigate={(href) => setUrl(String(href))}>
      <NavList {...args} activeUrl={url} />
    </RouterProvider>
  )
}

const meta = preview.meta({
  title: 'Librería (Untitled)/NavList',
  component: NavList,
  args: { items, activeUrl: '#resumen' },
  decorators: [
    (Story) => (
      <nav aria-label="Canal del equipo" className="w-72 border border-secondary">
        <Story />
      </nav>
    ),
  ],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('link', { name: 'Resumen' })).toHaveAttribute('aria-current', 'page')
  },
})

export const GrupoAbiertoConHiloActivo = meta.story({
  args: { activeUrl: '#s1-refinamiento' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('link', { name: /Refinamiento del backlog/ })).toHaveAttribute('aria-current', 'page')
  },
})

/** El grupo es un <details> nativo: el resumen recibe foco y abre/cierra el grupo. */
export const GrupoColapsable = meta.story({
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const grupo = c.getByText('Sprint 2').closest('details')!
    await expect(grupo).not.toHaveAttribute('open')
    const resumen2 = c.getByText('Sprint 2').closest('summary')!
    resumen2.focus()
    await expect(resumen2).toHaveFocus()
    // user-event no convierte Enter/Espacio en el clic nativo de <summary>; en el navegador sí lo hace.
    await userEvent.click(resumen2)
    await expect(grupo).toHaveAttribute('open')
    await userEvent.click(resumen2)
    await expect(grupo).not.toHaveAttribute('open')
  },
})

export const Navegacion = meta.story({
  render: (args) => <NavegacionInteractiva {...args} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByText('Sprint 2'))
    const grupo = c.getByText('Sprint 2').closest('details')!
    await userEvent.click(await within(grupo).findByRole('link', { name: 'Planeación' }))
    await waitFor(() => expect(within(grupo).getByRole('link', { name: 'Planeación' })).toHaveAttribute('aria-current', 'page'))
  },
})

export const NombresLargos = meta.story({
  args: {
    items: [
      { label: 'Un hilo con un nombre larguísimo que no cabe en la barra lateral', href: '#largo' },
    ],
    activeUrl: '#largo',
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  args: { activeUrl: '#s1-planeacion' },
})
