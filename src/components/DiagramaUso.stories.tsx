import preview from '../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { COLUMNAS, MODELO } from './DiagramaUso'
import { DiagramaUso } from './DiagramaUso'

const meta = preview.meta({
  title: 'Sitio/DiagramaUso',
  component: DiagramaUso,
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-5xl p-4">
        <Story />
      </div>
    ),
  ],
})

/** Pantalla ancha: se muestra la versión horizontal (desde 1024 px). */
export const Normal = meta.story({
  globals: { viewport: { value: 'desktop', isRotated: false } },
  parameters: { viewport: { options: { desktop: { name: 'Escritorio', styles: { width: '1280px', height: '900px' }, type: 'desktop' } } } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('img', { name: /Cómo se usan los tres agentes/ })).toBeInTheDocument()
    await expect(c.getByRole('heading', { name: 'Leyenda' })).toBeVisible()
    for (const col of COLUMNAS) await expect(c.getAllByText(col.skill).length).toBeGreaterThan(0)
    await expect(c.getAllByText(MODELO).length).toBeGreaterThan(0)
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro', viewport: { value: 'desktop', isRotated: false } },
  parameters: Normal.input.parameters,
})

/** Versión vertical (menos de 1024 px) a 320 px de ancho. */
export const Movil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth)
    await expect(within(canvasElement).getByRole('heading', { name: 'Leyenda' })).toBeVisible()
  },
})

export const Movil320Oscuro = meta.story({
  globals: { tema: 'oscuro', viewport: { value: 'mobile1', isRotated: false } },
})
