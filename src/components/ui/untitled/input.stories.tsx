import { useState, type ComponentProps } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Mail01 } from '@untitledui/icons'
import { Input } from './input'

function CampoConValidacion(args: ComponentProps<typeof Input>) {
  const [valor, setValor] = useState('')
  const corto = valor.length > 0 && valor.length < 3
  return <Input {...args} value={valor} onChange={setValor} isInvalid={corto} hint={corto ? 'Escribe al menos 3 caracteres.' : 'Mínimo 3 caracteres.'} />
}

const meta = preview.meta({
  title: 'Librería (Untitled)/Input',
  component: Input,
  args: { label: 'Nombre de usuario', placeholder: 'usuario.demo' },
  decorators: [(Story) => <div className="w-80 p-4"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const campo = within(canvasElement).getByRole('textbox', { name: 'Nombre de usuario' })
    await userEvent.tab()
    await expect(campo).toHaveFocus()
    await userEvent.keyboard('hola')
    await expect(campo).toHaveValue('hola')
  },
})

export const ConAyuda = meta.story({
  args: { hint: 'Usa datos inventados; no escribas datos personales.' },
  play: async ({ canvasElement }) => {
    const campo = within(canvasElement).getByRole('textbox')
    await expect(campo).toHaveAccessibleDescription('Usa datos inventados; no escribas datos personales.')
  },
})

export const ConIcono = meta.story({
  args: { icon: Mail01, label: 'Correo de prueba', placeholder: 'persona@ejemplo.invalid' },
})

export const Requerido = meta.story({ args: { isRequired: true } })

export const Invalido = meta.story({
  args: { isInvalid: true, hint: 'Escribe al menos 3 caracteres.', defaultValue: 'ab' },
  play: async ({ canvasElement }) => {
    const campo = within(canvasElement).getByRole('textbox')
    await expect(campo).toBeInvalid()
    await expect(campo).toHaveAccessibleDescription('Escribe al menos 3 caracteres.')
  },
})

export const Deshabilitado = meta.story({
  args: { isDisabled: true, defaultValue: 'No editable' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeDisabled()
  },
})

export const ValidacionEnVivo = meta.story({
  render: (args) => <CampoConValidacion {...args} />,
  play: async ({ canvasElement }) => {
    const campo = within(canvasElement).getByRole('textbox')
    await userEvent.type(campo, 'a')
    await expect(campo).toBeInvalid()
    await userEvent.type(campo, 'bc')
    await expect(campo).toBeValid()
  },
})

export const TextoLargo = meta.story({
  args: {
    label: 'Una etiqueta muy larga que describe con detalle qué debe escribir la persona en este campo del formulario',
    defaultValue: 'Un valor muy largo que no cabe en el ancho del campo y debe desplazarse sin romper el diseño',
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  args: { hint: 'Texto de ayuda' },
})

export const TemaOscuroInvalido = meta.story({
  globals: { tema: 'oscuro' },
  args: { isInvalid: true, hint: 'Hay un error.', defaultValue: 'x' },
})
