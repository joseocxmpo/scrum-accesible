import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { RadioButton, RadioGroup } from './radio-buttons'

const Grupo = ({ size, invalido, valor = 'equipo' }: { size?: 'sm' | 'md'; invalido?: boolean; valor?: string }) => (
  <RadioGroup aria-label="Plan" defaultValue={valor} size={size} isInvalid={invalido}>
    <RadioButton value="personal" label="Personal" hint="Para trabajar solo." />
    <RadioButton value="equipo" label="Equipo" hint="Para un equipo Scrum completo." />
    <RadioButton value="escuela" label="Escuela" hint="No disponible por ahora." isDisabled />
  </RadioGroup>
)

const meta = preview.meta({
  title: 'Librería (Untitled)/RadioButton',
  component: RadioGroup,
  decorators: [(Story) => <div className="max-w-sm p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  render: () => <Grupo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const equipo = c.getByRole('radio', { name: /Equipo/ })
    await expect(equipo).toBeChecked()
    equipo.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(c.getByRole('radio', { name: /Personal/ })).toBeChecked()
  },
})
export const Deshabilitada = meta.story({
  render: () => <Grupo />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('radio', { name: /Escuela/ })).toBeDisabled()
  },
})
export const TamanoMd = meta.story({ render: () => <Grupo size="md" /> })
export const Invalido = meta.story({ render: () => <Grupo invalido valor="personal" /> })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Grupo /> })
