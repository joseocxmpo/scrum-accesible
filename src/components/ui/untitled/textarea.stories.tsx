import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { TextArea } from './textarea'

const meta = preview.meta({
  title: 'Librería (Untitled)/TextArea',
  component: TextArea,
  args: { label: 'Mensaje', placeholder: 'Escribe un mensaje al equipo', rows: 3 },
  decorators: [(Story) => <div className="w-96 p-4"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const campo = within(canvasElement).getByRole('textbox', { name: 'Mensaje' })
    await userEvent.tab()
    await expect(campo).toHaveFocus()
    await userEvent.keyboard('Hola{Enter}equipo')
    await expect(campo).toHaveValue('Hola\nequipo')
  },
})

export const ConAyuda = meta.story({
  args: { hint: 'Enter agrega un salto de línea.' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toHaveAccessibleDescription('Enter agrega un salto de línea.')
  },
})

export const Requerido = meta.story({ args: { isRequired: true } })

export const Invalido = meta.story({
  args: { isInvalid: true, hint: 'El mensaje no puede estar vacío.' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeInvalid()
  },
})

export const Deshabilitado = meta.story({
  args: { isDisabled: true, defaultValue: 'No editable' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeDisabled()
  },
})

export const TextoLargo = meta.story({
  args: { defaultValue: 'Línea de texto muy larga '.repeat(30) },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  args: { hint: 'Texto de ayuda' },
})
