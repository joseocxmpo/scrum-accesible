import preview from '../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { TIPOS } from '@/data/practicas'
import { TipoBadge } from './TipoBadge'

const meta = preview.meta({
  title: 'Sitio/TipoBadge',
  component: TipoBadge,
  args: { tipo: 'a' },
  argTypes: { tipo: { control: 'inline-radio', options: TIPOS.map((t) => t.id) } },
})

export const TipoA = meta.story({
  args: { tipo: 'a' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('(a) Ficha')).toBeVisible()
  },
})
export const Mixta = meta.story({ args: { tipo: 'mixta' } })
export const TipoB = meta.story({ args: { tipo: 'b' } })
export const TipoC = meta.story({ args: { tipo: 'c' } })

/** Las cuatro variantes juntas: el texto va siempre, el borde distingue sin depender del color. */
export const TodasLasVariantes = meta.story({
  render: () => (
    <ul className="flex flex-wrap gap-3 p-4">
      {TIPOS.map((t) => (
        <li key={t.id}>
          <TipoBadge tipo={t.id} />
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvasElement }) => {
    for (const t of TIPOS) await expect(within(canvasElement).getByText(t.etiqueta)).toBeVisible()
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: TodasLasVariantes.input.render,
})

export const Movil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: TodasLasVariantes.input.render,
})
