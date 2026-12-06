/*
 * Referencias (Untitled): las pestañas tal como las muestra tabs.demo.tsx (cada tipo, horizontal y vertical, ancho completo),
 * dentro de una pantalla de ajustes con datos inventados.
 */
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { LayersTwo01, Lock01, Rows01, UserSquare, Users01 } from '@untitledui/icons'
import type { Key } from 'react-aria-components'
import { Tabs } from './tabs'
import { Input } from './input'
import { Toggle } from './toggle'

const tabs = [
  { id: 'datos', label: 'Mis datos', icon: Rows01 },
  { id: 'perfil', label: 'Perfil', icon: UserSquare },
  { id: 'seguridad', label: 'Seguridad', icon: Lock01 },
  { id: 'equipo', label: 'Equipo', icon: Users01, badge: 2 },
  { id: 'plan', label: 'Plan', icon: LayersTwo01 },
]

type Tipo = 'button-brand' | 'button-gray' | 'button-border' | 'button-minimal' | 'underline' | 'line'

const Ajustes = ({ type, orientation = 'horizontal', fullWidth }: { type: Tipo; orientation?: 'horizontal' | 'vertical'; fullWidth?: boolean }) => {
  const [clave, setClave] = useState<Key>('datos')
  const vertical = orientation === 'vertical'
  return (
    <Tabs orientation={orientation} selectedKey={clave} onSelectionChange={setClave} className={vertical ? 'flex gap-8' : 'w-full'}>
      <Tabs.List type={type} items={tabs} fullWidth={fullWidth} className={vertical ? 'w-56 shrink-0' : undefined}>
        {(tab) => <Tabs.Item {...tab} />}
      </Tabs.List>
      {tabs.map((t) => (
        <Tabs.Panel key={t.id} id={t.id} className="flex-1 pt-6">
          <h2 className="text-md font-semibold text-(color:--color-text-primary)">{t.label}</h2>
          <div className="mt-4 flex max-w-sm flex-col gap-4">
            <Input label="Nombre" placeholder="Ana Torres" />
            <Toggle label="Avisos por correo" hint="Datos de ejemplo, no se guardan." />
          </div>
        </Tabs.Panel>
      ))}
    </Tabs>
  )
}

const meta = preview.meta({
  title: 'Referencias (Untitled)/Tabs',
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div className="max-w-4xl"><Story /></div>],
})

const probar = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const c = within(canvasElement)
  await userEvent.click(c.getByRole('tab', { name: /Seguridad/ }))
  await expect(c.getByRole('tab', { name: /Seguridad/ })).toHaveAttribute('aria-selected', 'true')
  await expect(c.getByRole('tabpanel')).toHaveTextContent('Seguridad')
}

export const BotonMarcaHorizontal = meta.story({ render: () => <Ajustes type="button-brand" />, play: probar })
export const BotonMarcaVertical = meta.story({ render: () => <Ajustes type="button-brand" orientation="vertical" />, play: probar })
export const BotonGrisHorizontal = meta.story({ render: () => <Ajustes type="button-gray" /> })
export const BotonGrisVertical = meta.story({ render: () => <Ajustes type="button-gray" orientation="vertical" /> })
export const SubrayadoHorizontal = meta.story({ render: () => <Ajustes type="underline" />, play: probar })
export const SubrayadoAnchoCompleto = meta.story({ render: () => <Ajustes type="underline" fullWidth /> })
export const LineaVertical = meta.story({ render: () => <Ajustes type="line" orientation="vertical" /> })
export const BotonConBordeHorizontal = meta.story({ render: () => <Ajustes type="button-border" /> })
export const BotonConBordeVertical = meta.story({ render: () => <Ajustes type="button-border" orientation="vertical" /> })
export const BotonMinimoHorizontal = meta.story({ render: () => <Ajustes type="button-minimal" /> })
export const BotonMinimoAnchoCompleto = meta.story({ render: () => <Ajustes type="button-minimal" fullWidth /> })
export const BotonMinimoVertical = meta.story({ render: () => <Ajustes type="button-minimal" orientation="vertical" /> })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Ajustes type="underline" /> })
