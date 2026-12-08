import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Toggle } from './toggle'

const meta = preview.meta({
  title: 'Librería (Untitled)/Toggle',
  component: Toggle,
  args: { label: 'Avisos por correo', hint: 'Te escribimos cuando cambie tu sprint.' },
  decorators: [(Story) => <div className="max-w-sm p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const interruptor = within(canvasElement).getByRole('switch', { name: /Avisos por correo/ })
    await userEvent.tab()
    await expect(interruptor).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(interruptor).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(interruptor).not.toBeChecked()
  },
})
export const Activado = meta.story({ args: { defaultSelected: true } })
export const Deshabilitado = meta.story({
  args: { isDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('switch')).toBeDisabled()
  },
})
export const DeshabilitadoActivado = meta.story({ args: { isDisabled: true, defaultSelected: true } })
export const Delgado = meta.story({ args: { slim: true, defaultSelected: true } })
export const SoloElInterruptor = meta.story({ args: { label: undefined, hint: undefined, 'aria-label': 'Avisos por correo' } })
export const TamanoMd = meta.story({ args: { size: 'md', defaultSelected: true } })
export const TextoLargo = meta.story({ args: { label: 'Recibir avisos sobre cambios en el tablero del equipo y de los sprints con un nombre larguísimo' } })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { defaultSelected: true } })
