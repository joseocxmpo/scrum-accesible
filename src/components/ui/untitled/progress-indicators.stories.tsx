import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { ProgressBar } from './progress-indicators'
import { ProgressBarCircle, ProgressBarHalfCircle } from './progress-circles'

const meta = preview.meta({
  title: 'Librería (Untitled)/ProgressBar',
  component: ProgressBar,
  args: { value: 40, 'aria-label': 'Avance del sprint' },
  decorators: [(Story) => <div className="w-80 p-8 pb-16"><Story /></div>],
})

export const Predeterminada = meta.story({
  play: async ({ canvasElement }) => {
    const barra = within(canvasElement).getByRole('progressbar', { name: 'Avance del sprint' })
    await expect(barra).toHaveAttribute('aria-valuenow', '40')
  },
})
export const TextoALaDerecha = meta.story({ args: { labelPosition: 'right' } })
export const TextoAbajo = meta.story({ args: { labelPosition: 'bottom' } })
export const TextoFlotanteArriba = meta.story({ args: { labelPosition: 'top-floating' }, decorators: [(Story) => <div className="pt-12"><Story /></div>] })
export const TextoFlotanteAbajo = meta.story({ args: { labelPosition: 'bottom-floating' } })
export const Vacia = meta.story({ args: { value: 0, labelPosition: 'right' } })
export const Completa = meta.story({ args: { value: 100, labelPosition: 'right' } })
export const SinNombreExplicito = meta.story({
  args: { 'aria-label': undefined },
  play: async ({ canvasElement }) => {
    // Nombre por defecto "Progreso" (axe exige un nombre accesible en role="progressbar").
    await expect(within(canvasElement).getByRole('progressbar', { name: 'Progreso' })).toBeVisible()
  },
})
export const Circulo = meta.story({
  render: () => (
    <div className="flex items-end gap-8">
      <ProgressBarCircle value={70} size="xxs" aria-label="Avance de ejemplo" />
      <ProgressBarCircle value={70} size="sm" label="Completado" />
      <ProgressBarCircle value={30} size="lg" label="Completado" />
    </div>
  ),
})
export const SemiCirculo = meta.story({
  render: () => (
    <div className="flex items-end gap-8">
      <ProgressBarHalfCircle value={70} size="sm" />
      <ProgressBarHalfCircle value={30} size="lg" label="Completado" />
    </div>
  ),
})
export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <div className="flex flex-col gap-6">
      <ProgressBar value={40} labelPosition="right" aria-label="Avance del sprint" />
      <ProgressBarCircle value={70} size="sm" label="Completado" />
    </div>
  ),
})
