import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Heading } from 'react-aria-components'
import { Button } from './button'
import { Badge } from './badge'
import { SlideoutMenu } from './slideout-menu'

const meta = preview.meta({
  title: 'Librería (Untitled)/SlideoutMenu',
  component: SlideoutMenu,
})

const Ejemplo = ({ abierto = false, largo = false }: { abierto?: boolean; largo?: boolean }) => (
  <SlideoutMenu.Trigger defaultOpen={abierto}>
    <Button color="secondary">Ver prácticas del marco</Button>
    <SlideoutMenu isDismissable aria-label="Prácticas del marco">
      {({ close }) => (
        <>
          <SlideoutMenu.Header onClose={close}>
            <Heading slot="title" className="text-lg font-semibold text-(color:--color-text-primary)">
              Prácticas del marco
            </Heading>
            <p className="mt-1 text-sm text-tertiary">Para este momento del sprint.</p>
          </SlideoutMenu.Header>
          <SlideoutMenu.Content role="region" aria-label="Contenido del panel" tabIndex={0}>
            <Badge color="brand">Planeación</Badge>
            {Array.from({ length: largo ? 30 : 3 }, (_, i) => (
              <p key={i} className="text-sm text-secondary">Práctica de ejemplo {i + 1}: texto inventado para la demostración.</p>
            ))}
          </SlideoutMenu.Content>
          <SlideoutMenu.Footer className="flex justify-end">
            <Button onPress={close}>Entendido</Button>
          </SlideoutMenu.Footer>
        </>
      )}
    </SlideoutMenu>
  </SlideoutMenu.Trigger>
)

export const Cerrado = meta.story({
  render: () => <div className="p-4"><Ejemplo /></div>,
})

/** Teclado: Enter abre, Esc cierra y el foco vuelve al botón; el botón Cerrar también cierra. */
export const AbrirYCerrarConTeclado = meta.story({
  render: () => <div className="p-4"><Ejemplo /></div>,
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Ver prácticas del marco' })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    const cuerpo = within(document.body)
    const panel = await cuerpo.findByRole('dialog', { name: 'Prácticas del marco' })
    await waitFor(() => expect(panel).toBeVisible())
    await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(cuerpo.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(boton).toHaveFocus())
    await userEvent.keyboard('{Enter}')
    await userEvent.click(await cuerpo.findByRole('button', { name: 'Cerrar' }))
    await waitFor(() => expect(cuerpo.queryByRole('dialog')).toBeNull())
  },
})

export const Abierto = meta.story({
  render: () => <div className="p-4"><Ejemplo abierto /></div>,
})

export const AbiertoTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => <div className="p-4"><Ejemplo abierto /></div>,
})

export const ContenidoLargo = meta.story({
  render: () => <div className="p-4"><Ejemplo abierto largo /></div>,
})
