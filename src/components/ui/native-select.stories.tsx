import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from './native-select'

const meta = {
  title: 'Línea base (shadcn)/NativeSelect',
  component: NativeSelect,
} satisfies Meta<typeof NativeSelect>
export default meta
type Story = StoryObj<typeof meta>

const opciones = (
  <>
    <NativeSelectOption value="po">Product Owner</NativeSelectOption>
    <NativeSelectOption value="dev">Developers</NativeSelectOption>
    <NativeSelectOption value="sm">Scrum Master</NativeSelectOption>
  </>
)

export const Predeterminado: Story = {
  render: (args) => (
    <div className="flex flex-col gap-1.5 p-4">
      <label htmlFor="rol">Rol de ejemplo</label>
      <NativeSelect id="rol" {...args}>
        {opciones}
      </NativeSelect>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const sel = within(canvasElement).getByLabelText('Rol de ejemplo')
    await userEvent.tab()
    await expect(sel).toHaveFocus()
    await userEvent.selectOptions(sel, 'dev')
    await expect(sel).toHaveValue('dev')
  },
}

export const Pequeno: Story = {
  args: { size: 'sm' },
  render: (args) => (
    <div className="flex flex-col gap-1.5 p-4">
      <label htmlFor="rol-sm">Rol (tamaño pequeño)</label>
      <NativeSelect id="rol-sm" {...args}>
        {opciones}
      </NativeSelect>
    </div>
  ),
}

export const Deshabilitado: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 p-4">
      <label htmlFor="rol-dis">Rol (deshabilitado)</label>
      <NativeSelect id="rol-dis" disabled>
        {opciones}
      </NativeSelect>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText('Rol (deshabilitado)')).toBeDisabled()
  },
}

export const Invalido: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 p-4">
      <label htmlFor="rol-inv">Rol (inválido)</label>
      <NativeSelect id="rol-inv" aria-invalid="true" aria-describedby="rol-inv-ayuda">
        <NativeSelectOption value="">Elige una opción</NativeSelectOption>
        {opciones}
      </NativeSelect>
      <p id="rol-inv-ayuda" className="text-sm text-destructive">Selecciona un rol para continuar.</p>
    </div>
  ),
}

export const ConGrupos: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 p-4">
      <label htmlFor="rol-grp">Rol agrupado</label>
      <NativeSelect id="rol-grp">
        <NativeSelectOptGroup label="Equipo de producto">
          <NativeSelectOption value="po">Product Owner</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Equipo técnico">
          <NativeSelectOption value="dev">Developers</NativeSelectOption>
          <NativeSelectOption value="sm">Scrum Master</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  ),
}

export const TextoLargo: Story = {
  render: () => (
    <div className="flex w-56 flex-col gap-1.5 p-4">
      <label htmlFor="rol-lg">Opción con texto largo</label>
      <NativeSelect id="rol-lg" className="w-full">
        <NativeSelectOption value="a">
          Una opción con un texto extremadamente largo para probar el desborde en el selector
        </NativeSelectOption>
        <NativeSelectOption value="b">Opción corta</NativeSelectOption>
      </NativeSelect>
    </div>
  ),
}

export const TemaOscuro: Story = {
  globals: { tema: 'oscuro' },
  render: Predeterminado.render,
  args: {},
}
