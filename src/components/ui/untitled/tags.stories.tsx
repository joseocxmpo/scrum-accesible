import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Tag, TagGroup, TagList, type TagItem } from './tags'

const base: TagItem[] = [
  { id: 'a11y', label: 'Accesibilidad' },
  { id: 'sprint', label: 'Sprint', dot: true },
  { id: 'backlog', label: 'Backlog', count: 5 },
  { id: 'retro', label: 'Retrospectiva', dot: true, count: 2 },
]

const Cerrables = ({ size = 'md' as 'sm' | 'md' | 'lg' }) => {
  const [etiquetas, setEtiquetas] = useState(base)
  return (
    <TagGroup label="Etiquetas del hilo" size={size} onRemove={(claves) => setEtiquetas(etiquetas.filter((t) => !claves.has(t.id)))}>
      <TagList className="flex flex-wrap items-start gap-3" items={etiquetas.map((t) => ({ ...t, onClose: () => {} }))} renderEmptyState={() => <p className="text-sm text-tertiary">Sin etiquetas.</p>}>
        {(item) => <Tag {...item}>{item.label}</Tag>}
      </TagList>
    </TagGroup>
  )
}

const meta = preview.meta({
  title: 'Librería (Untitled)/Tags',
  component: TagGroup,
  decorators: [(Story) => <div className="p-6"><Story /></div>],
})

export const Predeterminadas = meta.story({
  render: () => (
    <TagGroup label="Etiquetas del hilo" size="md">
      <TagList className="flex flex-wrap gap-3" items={base}>
        {(item) => <Tag {...item}>{item.label}</Tag>}
      </TagList>
    </TagGroup>
  ),
})
export const ConBotonParaQuitar = meta.story({
  render: () => <Cerrables />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('row').length).toBe(4)
    await userEvent.click(c.getAllByRole('button', { name: /Quitar esta etiqueta/ })[0])
    await expect(c.getAllByRole('row').length).toBe(3)
  },
})
export const QuitarConTeclado = meta.story({
  render: () => <Cerrables />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    c.getAllByRole('row')[0].focus()
    await userEvent.keyboard('{Delete}')
    await expect(c.getAllByRole('row').length).toBe(3)
  },
})
export const Tamanos = meta.story({
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((tam) => (
        <TagGroup key={tam} label={`Etiquetas ${tam}`} size={tam}>
          <TagList className="flex flex-wrap gap-3" items={base}>
            {(item) => <Tag {...item}>{item.label}</Tag>}
          </TagList>
        </TagGroup>
      ))}
    </div>
  ),
})
export const Seleccionables = meta.story({
  render: () => (
    <TagGroup label="Filtrar por etiqueta" size="md" selectionMode="multiple">
      <TagList className="flex flex-wrap gap-3" items={base}>
        {(item) => <Tag {...item}>{item.label}</Tag>}
      </TagList>
    </TagGroup>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const primera = c.getAllByRole('row')[0]
    primera.focus()
    await userEvent.keyboard(' ')
    await expect(primera).toHaveAttribute('aria-selected', 'true')
  },
})
export const Deshabilitada = meta.story({
  render: () => (
    <TagGroup label="Etiquetas" size="md" selectionMode="multiple">
      <TagList className="flex gap-3">
        <Tag id="uno" isDisabled>Deshabilitada</Tag>
        <Tag id="dos">Activa</Tag>
      </TagList>
    </TagGroup>
  ),
})
export const TextoLargo = meta.story({
  render: () => (
    <div className="w-60">
      <TagGroup label="Etiquetas" size="md">
        <TagList className="flex flex-wrap gap-3">
          <Tag id="largo">Una etiqueta con un nombre larguísimo que debería envolver o recortarse</Tag>
        </TagList>
      </TagGroup>
    </div>
  ),
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Cerrables /> })
