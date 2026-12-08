import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Checkbox } from './checkbox'

const meta = preview.meta({
  title: 'Librería (Untitled)/Checkbox',
  component: Checkbox,
  args: { label: 'Recordarme', hint: 'Guarda mis datos de acceso para la próxima vez.' },
  decorators: [(Story) => <div className="max-w-sm p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const casilla = c.getByRole('checkbox', { name: /Recordarme/ })
    await userEvent.tab()
    await expect(casilla).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(casilla).toBeChecked()
    await userEvent.click(c.getByText('Recordarme'))
    await expect(casilla).not.toBeChecked()
  },
})
export const Marcada = meta.story({ args: { defaultSelected: true } })
export const Indeterminada = meta.story({ args: { isIndeterminate: true } })
export const Deshabilitada = meta.story({
  args: { isDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('checkbox')).toBeDisabled()
  },
})
export const DeshabilitadaMarcada = meta.story({ args: { isDisabled: true, defaultSelected: true } })
export const SoloLaCasilla = meta.story({ args: { label: undefined, hint: undefined, 'aria-label': 'Seleccionar fila' } })
export const Invalida = meta.story({ args: { isInvalid: true, hint: 'Debes aceptar para continuar.' } })
export const TamanoMd = meta.story({ args: { size: 'md', defaultSelected: true } })
export const TextoLargo = meta.story({ args: { label: 'Acepto recibir avisos sobre cambios en el tablero del equipo, del sprint y de las retrospectivas, aunque el texto sea larguísimo' } })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { defaultSelected: true } })
