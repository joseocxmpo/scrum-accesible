import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Heading } from 'react-aria-components'
import { Button } from './button'
import { Input } from './input'
import { Dialog, DialogTrigger, Modal, ModalOverlay } from './modal'

const meta = preview.meta({
  title: 'Librería (Untitled)/Modal',
  component: Modal,
})

const Ejemplo = ({ abierto = false, largo = false }: { abierto?: boolean; largo?: boolean }) => (
  <DialogTrigger defaultOpen={abierto}>
    <Button>Iniciar sesión (simulado)</Button>
    <ModalOverlay isDismissable>
      <Modal className="max-w-md">
        <Dialog>
          {({ close }) => (
            <div className="flex flex-col gap-4 p-6">
              <Heading slot="title" className="text-lg font-semibold text-(color:--color-text-primary)">
                Iniciar sesión (simulado)
              </Heading>
              <p className="text-sm text-tertiary">Entrada de demostración: no se guarda ningún dato.</p>
              <Input label="Usuario de ejemplo" placeholder="usuario.demo" />
              {largo && Array.from({ length: 20 }, (_, i) => <p key={i} className="text-sm text-secondary">Párrafo de relleno {i + 1}.</p>)}
              <div className="flex justify-end gap-2">
                <Button color="secondary" onPress={close}>Cancelar</Button>
                <Button onPress={close}>Entrar</Button>
              </div>
            </div>
          )}
        </Dialog>
      </Modal>
    </ModalOverlay>
  </DialogTrigger>
)

export const Cerrado = meta.story({
  render: () => <div className="p-4"><Ejemplo /></div>,
})

/** Teclado: Enter abre, el foco entra al diálogo, Esc cierra y el foco vuelve al botón. */
export const AbrirYCerrarConTeclado = meta.story({
  render: () => <div className="p-4"><Ejemplo /></div>,
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Iniciar sesión (simulado)' })
    await userEvent.tab()
    await expect(boton).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const cuerpo = within(document.body)
    const dialogo = await cuerpo.findByRole('dialog', { name: 'Iniciar sesión (simulado)' })
    await waitFor(() => expect(dialogo).toBeVisible())
    await waitFor(() => expect(dialogo.contains(document.activeElement)).toBe(true))
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(cuerpo.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(boton).toHaveFocus())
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
