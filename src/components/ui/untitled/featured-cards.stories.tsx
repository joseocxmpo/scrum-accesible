import preview from '../../../../.storybook/preview'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FeaturedCardProgressBar, FeaturedCardProgressCircle } from './featured-cards'

const comunes = {
  title: 'Espacio usado',
  description: 'Tu equipo usó el 80 % del espacio disponible. ¿Necesitan más?',
  confirmLabel: 'Ampliar plan',
  progress: 80,
  onDismiss: fn(),
  onConfirm: fn(),
}

const meta = preview.meta({
  title: 'Librería (Untitled)/FeaturedCards',
  component: FeaturedCardProgressBar,
  args: comunes,
  decorators: [(Story) => <div className="w-62 p-8"><Story /></div>],
})

export const BarraDeProgreso = meta.story({
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '80')
    await userEvent.click(c.getByRole('button', { name: 'Ampliar plan' }))
    await expect(args.onConfirm).toHaveBeenCalled()
    await userEvent.click(c.getByRole('button', { name: 'Descartar' }))
    await expect(args.onDismiss).toHaveBeenCalled()
  },
})
export const CirculoDeProgreso = meta.story({ render: (args) => <FeaturedCardProgressCircle {...args} /> })
export const TextoLargo = meta.story({
  args: { title: 'Un título muy largo que ocupa varias líneas dentro de la tarjeta destacada', description: 'Descripción extensa '.repeat(8) },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' } })
export const CirculoTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: (args) => <FeaturedCardProgressCircle {...args} /> })
