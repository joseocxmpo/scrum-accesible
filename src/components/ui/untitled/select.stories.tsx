import type { ComponentProps } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Users01 } from '@untitledui/icons'
import { Select } from './select'

const ROLES = [
  { id: 'po', label: 'Product Owner' },
  { id: 'dev', label: 'Developers' },
  { id: 'sm', label: 'Scrum Master' },
  { id: 'ext', label: 'Rol no disponible', isDisabled: true },
]

const PAISES_INVENTADOS = Array.from({ length: 30 }, (_, i) => ({ id: `op-${i + 1}`, label: `Opción de ejemplo ${i + 1}` }))

function Opciones(args: ComponentProps<typeof Select>) {
  return <Select {...args}>{(item) => <Select.Item {...item} />}</Select>
}

const meta = preview.meta({
  title: 'Librería (Untitled)/Select',
  component: Select,
  args: { children: null, 'aria-label': 'Rol', placeholder: 'Elige un rol', items: ROLES },
  render: (args) => <Opciones {...args} />,
  decorators: [(Story) => <div className="w-80 p-4 pb-72"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button')
    await userEvent.tab()
    await expect(boton).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const lista = await within(document.body).findByRole('listbox')
    await expect(within(lista).getAllByRole('option')).toHaveLength(4)
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull())
    await expect(boton).toHaveTextContent('Product Owner')
  },
})

export const ConEtiquetaYAyuda = meta.story({
  args: { label: 'Rol', 'aria-label': undefined, hint: 'Usa un rol de ejemplo; no escribas datos personales.' },
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: /Rol/ })
    await expect(boton).toHaveAccessibleDescription('Usa un rol de ejemplo; no escribas datos personales.')
  },
})

export const Requerido = meta.story({
  args: { label: 'Rol', 'aria-label': undefined, isRequired: true },
})

export const ConIcono = meta.story({
  args: { icon: Users01 },
})

export const ConValorSeleccionado = meta.story({
  args: { defaultSelectedKey: 'dev' },
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button')
    await expect(boton).toHaveTextContent('Developers')
    await userEvent.click(boton)
    const opcion = await within(document.body).findByRole('option', { name: /Developers/ })
    await expect(opcion).toHaveAttribute('aria-selected', 'true')
  },
})

export const Deshabilitado = meta.story({
  args: { isDisabled: true, defaultSelectedKey: 'po' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button')).toBeDisabled()
  },
})

export const Invalido = meta.story({
  args: { label: 'Rol', 'aria-label': undefined, isInvalid: true, hint: 'Elige un rol para continuar.' },
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: /Rol/ })
    await expect(boton).toHaveAccessibleDescription('Elige un rol para continuar.')
    await expect(canvasElement.querySelector('[data-invalid]')).not.toBeNull()
  },
})

export const OpcionDeshabilitada = meta.story({
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    const opcion = await within(document.body).findByRole('option', { name: /Rol no disponible/ })
    await expect(opcion).toHaveAttribute('aria-disabled', 'true')
  },
})

export const ListaLarga = meta.story({
  args: { items: PAISES_INVENTADOS, placeholder: 'Elige una opción' },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    const lista = await within(document.body).findByRole('listbox')
    await expect(within(lista).getAllByRole('option').length).toBeGreaterThan(10)
    await userEvent.keyboard('{End}')
  },
})

export const TextoLargo = meta.story({
  args: {
    items: [{ id: 'l', label: 'Una opción con un nombre extremadamente largo que no cabe en el ancho del campo' }],
    defaultSelectedKey: 'l',
  },
})

export const Tamanos = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Opciones {...args} size="sm" aria-label="Rol pequeño" />
      <Opciones {...args} size="md" aria-label="Rol mediano" />
      <Opciones {...args} size="lg" aria-label="Rol grande" />
    </div>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  args: { label: 'Rol', 'aria-label': undefined, hint: 'Texto de ayuda', defaultSelectedKey: 'sm' },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    await within(document.body).findByRole('listbox')
  },
})

export const TemaOscuroInvalido = meta.story({
  globals: { tema: 'oscuro' },
  args: { label: 'Rol', 'aria-label': undefined, isInvalid: true, hint: 'Elige un rol para continuar.' },
})

export const TemaOscuroDeshabilitado = meta.story({
  globals: { tema: 'oscuro' },
  args: { isDisabled: true },
})
