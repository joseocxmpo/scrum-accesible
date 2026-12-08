import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { Avatar } from './avatar'

const meta = preview.meta({
  title: 'Librería (Untitled)/Avatar',
  component: Avatar,
  args: { initials: 'AP', size: 'md' },
})

const tamanos = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('AP')).toBeVisible()
  },
})

export const Tamanos = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {tamanos.map((t) => (
        <Avatar key={t} size={t} initials="PO" />
      ))}
    </div>
  ),
})

export const ConIndicador = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Avatar size="lg" initials="SM" status="online" />
      <Avatar size="lg" initials="DV" status="offline" />
      <Avatar size="lg" initials="PO" verified />
      <Avatar size="lg" initials="QA" count={3} />
    </div>
  ),
})

export const SinTexto = meta.story({
  args: { initials: undefined },
  render: (args) => (
    <div className="flex items-center gap-3 p-4">
      <Avatar {...args} />
      <Avatar {...args} size="xl" />
    </div>
  ),
})

export const ConBorde = meta.story({
  args: { border: true },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: ConIndicador.input.render,
})
