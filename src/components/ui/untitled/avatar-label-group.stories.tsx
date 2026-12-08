import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { AvatarLabelGroup } from './avatar-label-group'

const meta = preview.meta({
  title: 'Librería (Untitled)/AvatarLabelGroup',
  component: AvatarLabelGroup,
  args: { size: 'md', initials: 'AT', title: 'Ana Torres', subtitle: 'ana@ejemplo.test' },
  decorators: [(Story) => <div className="w-64 p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Ana Torres')).toBeVisible()
  },
})
export const Tamanos = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => <AvatarLabelGroup key={size} {...args} size={size} />)}
    </div>
  ),
})
export const EnLinea = meta.story({ args: { status: 'online' } })
export const Redondeado = meta.story({ args: { rounded: true } })
export const TextoLargo = meta.story({ args: { title: 'Un nombre larguísimo que no cabe en el ancho disponible', subtitle: 'una-direccion-de-correo-muy-larga@ejemplo.test' } })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { status: 'online' } })
