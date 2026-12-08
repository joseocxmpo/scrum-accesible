import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button } from './button'
import { Tooltip } from './tooltip'
import { Plus } from '@untitledui/icons'

const meta = preview.meta({
  title: 'Librería (Untitled)/Tooltip',
  component: Tooltip,
})

/** Dependencia de Input/Label. El texto del tooltip no debe ser la única forma de saber qué hace un botón. */
export const FocoMuestraTooltip = meta.story({
  render: () => (
    <div className="p-16">
      <Tooltip title="Agregar hilo" description="Crea un hilo nuevo en el sprint.">
        <Button color="secondary" iconLeading={Plus} aria-label="Agregar hilo" />
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Agregar hilo' })
    await userEvent.tab()
    await expect(boton).toHaveFocus()
    await waitFor(() => expect(within(document.body).getByRole('tooltip')).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('tooltip')).toBeNull())
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: FocoMuestraTooltip.input.render,
})
