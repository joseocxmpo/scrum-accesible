import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { LayersTwo01, Lock01, Rows01, UserSquare, Users01 } from '@untitledui/icons'
import type { Key } from 'react-aria-components'
import { Tabs } from './tabs'

const tabs = [
  { id: 'detalles', label: 'Mis datos' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'contrasena', label: 'Contraseña' },
  { id: 'equipo', label: 'Equipo' },
  { id: 'avisos', label: 'Avisos', badge: 2 },
]
const tabsConIcono = [
  { id: 'detalles', label: 'Mis datos', icon: Rows01 },
  { id: 'perfil', label: 'Perfil', icon: UserSquare },
  { id: 'contrasena', label: 'Contraseña', icon: Lock01 },
  { id: 'equipo', label: 'Equipo', icon: Users01, badge: 2 },
  { id: 'plan', label: 'Plan', icon: LayersTwo01 },
]

type Tipo = 'button-brand' | 'button-gray' | 'button-border' | 'button-minimal' | 'underline' | 'line'

/** Pestañas con sus paneles: React Aria relaciona cada pestaña con su panel (aria-controls) y maneja las flechas. */
const Ejemplo = ({ type, orientation = 'horizontal', fullWidth = false, items = tabs, size = 'sm' }: { type: Tipo; orientation?: 'horizontal' | 'vertical'; fullWidth?: boolean; items?: typeof tabs; size?: 'sm' | 'md' }) => {
  const [clave, setClave] = useState<Key>('detalles')
  return (
    <Tabs orientation={orientation} selectedKey={clave} onSelectionChange={setClave} className={fullWidth ? 'w-full' : 'w-max max-w-full'}>
      <Tabs.List type={type} items={items} size={size} fullWidth={fullWidth}>
        {(tab) => <Tabs.Item {...tab} />}
      </Tabs.List>
      {items.map((t) => (
        <Tabs.Panel key={t.id} id={t.id} className="pt-4 text-sm text-tertiary">
          Contenido de «{t.label}».
        </Tabs.Panel>
      ))}
    </Tabs>
  )
}

const meta = preview.meta({
  title: 'Librería (Untitled)/Tabs',
  component: Tabs,
  decorators: [(Story) => <div className="w-full max-w-3xl p-6"><Story /></div>],
})

export const BotonMarca = meta.story({
  render: () => <Ejemplo type="button-brand" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const primera = c.getByRole('tab', { name: 'Mis datos' })
    await expect(primera).toHaveAttribute('aria-selected', 'true')
    primera.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(c.getByRole('tab', { name: 'Perfil' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(c.getByRole('tab', { name: 'Perfil' })).toHaveAttribute('aria-selected', 'true')
    await expect(c.getByRole('tabpanel')).toHaveTextContent('Perfil')
  },
})
export const BotonGris = meta.story({ render: () => <Ejemplo type="button-gray" /> })
export const BotonConBorde = meta.story({ render: () => <Ejemplo type="button-border" /> })
export const BotonMinimo = meta.story({ render: () => <Ejemplo type="button-minimal" /> })
export const Subrayado = meta.story({ render: () => <Ejemplo type="underline" /> })
export const AnchoCompleto = meta.story({ render: () => <Ejemplo type="underline" fullWidth items={tabsConIcono} /> })
export const ConIconosTamanoMd = meta.story({ render: () => <Ejemplo type="button-brand" items={tabsConIcono} size="md" /> })
export const VerticalBotonMarca = meta.story({
  render: () => <Ejemplo type="button-brand" orientation="vertical" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    c.getByRole('tab', { name: 'Mis datos' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(c.getByRole('tab', { name: 'Perfil' })).toHaveFocus()
  },
})
export const VerticalLinea = meta.story({ render: () => <Ejemplo type="line" orientation="vertical" /> })
export const Deshabilitada = meta.story({
  render: () => (
    <Tabs>
      <Tabs.List type="button-brand" items={tabs.slice(0, 3)}>
        {(tab) => <Tabs.Item {...tab} isDisabled={tab.id === 'perfil'} />}
      </Tabs.List>
      {tabs.slice(0, 3).map((t) => <Tabs.Panel key={t.id} id={t.id} className="pt-4 text-sm text-tertiary">Contenido de «{t.label}».</Tabs.Panel>)}
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('tab', { name: 'Perfil' })).toHaveAttribute('aria-disabled', 'true')
  },
})
export const TextoLargo = meta.story({
  render: () => <Ejemplo type="button-brand" items={[{ id: 'detalles', label: 'Una pestaña con un nombre larguísimo que desborda' }, { id: 'perfil', label: 'Perfil' }]} />,
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Ejemplo type="underline" items={tabsConIcono} /> })
