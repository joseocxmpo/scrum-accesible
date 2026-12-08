import preview from '../../../../.storybook/preview'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Copy01, Edit01, Trash01 } from '@untitledui/icons'
import { ButtonUtility } from './button-utility'

const meta = preview.meta({
  title: 'Librería (Untitled)/ButtonUtility',
  component: ButtonUtility,
  args: { icon: Edit01, tooltip: 'Editar', onPress: fn() },
  parameters: { layout: 'centered' },
  decorators: [(Story) => <div className="p-16"><Story /></div>],
})

export const Terciario = meta.story({
  args: { color: 'tertiary', size: 'xs' },
  play: async ({ canvasElement, args }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Editar' })
    await userEvent.tab()
    await expect(boton).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onPress).toHaveBeenCalled()
  },
})
export const Secundario = meta.story({ args: { color: 'secondary', size: 'sm' } })
export const TamanosYColores = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      {(['secondary', 'tertiary'] as const).flatMap((color) =>
        (['xs', 'sm'] as const).map((size) => <ButtonUtility key={color + size} color={color} size={size} icon={Copy01} tooltip={`${color} ${size}`} />),
      )}
    </div>
  ),
})
export const Deshabilitado = meta.story({
  args: { isDisabled: true, color: 'secondary' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button', { name: 'Editar' })).toBeDisabled()
  },
})
export const ConTooltipAlFoco = meta.story({
  args: { icon: Trash01, tooltip: 'Eliminar', color: 'secondary' },
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button', { name: 'Eliminar' })).toHaveFocus()
    await waitFor(() => expect(within(document.body).getByRole('tooltip')).toBeVisible())
  },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { color: 'secondary' } })
