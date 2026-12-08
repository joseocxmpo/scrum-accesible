import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import { Button } from '@/components/ui/untitled/button'
import { Alert } from './alert'

const colores = ['gray', 'brand', 'error', 'warning', 'success'] as const

const meta = preview.meta({
  title: 'Librería (propios)/Alert',
  component: Alert,
  args: { title: 'Cambios del Sprint guardados', children: 'El Product Owner puede revisar el tablero actualizado.' },
  decorators: [(Story) => <div className="max-w-xl p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('status')).toHaveTextContent('Cambios del Sprint guardados')
  },
})
export const TodosLosColores = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-4">
      {colores.map((color) => <Alert key={color} {...args} color={color} title={'Aviso ' + color} />)}
    </div>
  ),
})
export const ConAcciones = meta.story({
  args: { color: 'warning', title: 'Faltan criterios de aceptación', actions: <><Button size="sm" color="secondary">Ignorar</Button><Button size="sm" color="link-color">Ver historias</Button></> },
})
export const SoloTitulo = meta.story({ args: { children: undefined, color: 'success' } })
/** role="alert" solo cuando un error exige atención inmediata. */
export const ErrorUrgente = meta.story({
  args: { color: 'error', role: 'alert', title: 'No se pudo guardar el Sprint', children: 'Revisa tu conexión e inténtalo otra vez.' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toBeVisible()
  },
})
export const Cerrable = meta.story({
  render: function Render(args) {
    const [abierto, setAbierto] = useState(true)
    return abierto ? <Alert {...args} onClose={() => setAbierto(false)} /> : <p>Aviso cerrado.</p>
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('button', { name: 'Cerrar aviso' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(c.queryByRole('status')).toBeNull()
  },
})
export const CerrarConClic = meta.story({
  render: Cerrable.input.render,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.hover(c.getByRole('button', { name: 'Cerrar aviso' }))
    await userEvent.click(c.getByRole('button', { name: 'Cerrar aviso' }))
    await expect(c.queryByRole('status')).toBeNull()
  },
})
export const TextoLargo = meta.story({
  args: { color: 'brand', title: 'Una explicación bastante larga del motivo por el que el Product Owner debe revisar la Definition of Done antes de cerrar el Sprint', children: 'Palabra_extremadamente_larga_sin_espacios_para_probar_el_desborde_del_texto_en_la_tarjeta_de_aviso ' + 'Texto repetido para ocupar varias líneas. '.repeat(4), onClose: () => {} },
})
export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: TodosLosColores.input.render,
})
export const Movil320 = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  args: { color: 'error', onClose: () => {}, actions: <Button size="sm" color="secondary">Reintentar</Button> },
})
