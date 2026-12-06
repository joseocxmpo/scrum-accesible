import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { ButtonGroup, ButtonGroupItem } from './button-group'
import { Grid01 } from '@untitledui/icons'

function FiltroControlado() {
  const [sel, setSel] = useState<Set<string | number>>(new Set(['todo']))
  return (
    <ButtonGroup aria-label="Filtrar publicaciones" selectedKeys={sel} onSelectionChange={(k) => k.size > 0 && setSel(new Set(k))} disallowEmptySelection>
      <ButtonGroupItem id="todo">Todo</ButtonGroupItem>
      <ButtonGroupItem id="rol">Mi rol</ButtonGroupItem>
      <ButtonGroupItem id="pendiente">Pendiente de mí</ButtonGroupItem>
    </ButtonGroup>
  )
}

const meta = preview.meta({
  title: 'Librería (Untitled)/ButtonGroup',
  component: ButtonGroup,
  decorators: [(Story) => <div className="p-4"><Story /></div>],
})

/** Filtro segmentado: React Aria lo expone como grupo de botones con aria-pressed/role radio según el modo. */
export const Filtro = meta.story({
  render: () => <FiltroControlado />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const todo = c.getByRole('radio', { name: 'Todo' })
    await expect(todo).toBeChecked()
    await userEvent.tab()
    await expect(todo).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(c.getByRole('radio', { name: 'Mi rol' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(c.getByRole('radio', { name: 'Mi rol' })).toBeChecked()
    await userEvent.click(c.getByRole('radio', { name: 'Pendiente de mí' }))
    await expect(c.getByRole('radio', { name: 'Pendiente de mí' })).toBeChecked()
  },
})

export const Tamanos = meta.story({
  render: () => (
    <div className="flex flex-col items-start gap-3">
      {(['sm', 'md', 'lg'] as const).map((s) => (
        <ButtonGroup key={s} size={s} aria-label={`Tamaño ${s}`} defaultSelectedKeys={['a']}>
          <ButtonGroupItem id="a">Todo</ButtonGroupItem>
          <ButtonGroupItem id="b">Mi rol</ButtonGroupItem>
        </ButtonGroup>
      ))}
    </div>
  ),
})

export const ConIcono = meta.story({
  render: () => (
    <ButtonGroup aria-label="Vista" defaultSelectedKeys={['a']}>
      <ButtonGroupItem id="a" iconLeading={Grid01}>
        Tarjetas
      </ButtonGroupItem>
      <ButtonGroupItem id="b">Lista</ButtonGroupItem>
    </ButtonGroup>
  ),
})

export const ElementoDeshabilitado = meta.story({
  render: () => (
    <ButtonGroup aria-label="Filtro con uno deshabilitado" defaultSelectedKeys={['a']}>
      <ButtonGroupItem id="a">Todo</ButtonGroupItem>
      <ButtonGroupItem id="b" isDisabled>
        Mi rol
      </ButtonGroupItem>
      <ButtonGroupItem id="c">Pendiente de mí</ButtonGroupItem>
    </ButtonGroup>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('radio', { name: 'Mi rol' })).toBeDisabled()
  },
})

export const TextoLargo = meta.story({
  render: () => (
    <div className="w-72">
      <ButtonGroup aria-label="Filtro largo" defaultSelectedKeys={['a']} className="max-w-full overflow-x-auto">
        <ButtonGroupItem id="a">Publicaciones pendientes de mi rol</ButtonGroupItem>
        <ButtonGroupItem id="b">Todo lo del sprint</ButtonGroupItem>
      </ButtonGroup>
    </div>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: Tamanos.input.render,
})
