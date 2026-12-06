import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import { Button } from '@/components/ui/untitled/button'
import { Notification, NotificationRegion } from './notification'

const colores = ['gray', 'brand', 'error', 'warning', 'success'] as const

const Region = ({ children }: { children: React.ReactNode }) => <NotificationRegion position="estatica">{children}</NotificationRegion>

const meta = preview.meta({
  title: 'Librería (propios)/Notification',
  component: Notification,
  args: { title: 'Historia HU-12 lista', children: 'Marta Ríos la marcó como Hecha.' },
  decorators: [(Story) => <div className="max-w-md p-6"><Story /></div>],
  render: (args) => <Region><Notification {...args} /></Region>,
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', { name: 'Notificaciones' })
    await expect(region).toHaveAttribute('aria-live', 'polite')
    await expect(within(region).getByText('Historia HU-12 lista')).toBeVisible()
  },
})
export const TodosLosColores = meta.story({
  render: (args) => <Region>{colores.map((color) => <Notification key={color} {...args} color={color} title={'Notificación ' + color} onClose={() => {}} />)}</Region>,
})
export const ConAcciones = meta.story({
  args: { color: 'brand', actions: <><Button size="sm" color="secondary">Después</Button><Button size="sm" color="link-color">Ver historia</Button></> },
})
export const SinTexto = meta.story({ args: { children: undefined } })
export const Cerrable = meta.story({
  render: function Render(args) {
    const [abierto, setAbierto] = useState(true)
    return <Region>{abierto ? <Notification {...args} onClose={() => setAbierto(false)} /> : <p>Notificación cerrada.</p>}</Region>
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('button', { name: 'Cerrar notificación' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(c.queryByText('Historia HU-12 lista')).toBeNull()
  },
})
/** La región ya existe; la notificación aparece después y se anuncia sin interrumpir. */
export const AparecePorAccion = meta.story({
  render: function Render(args) {
    const [n, setN] = useState(0)
    return (
      <div>
        <Button onPress={() => setN(n + 1)}>Avisar al equipo</Button>
        <NotificationRegion position="estatica" className="mt-4">
          {n > 0 && <Notification {...args} title={'Aviso número ' + n} onClose={() => setN(0)} />}
        </NotificationRegion>
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByRole('button', { name: 'Avisar al equipo' }))
    await expect(within(c.getByRole('region', { name: 'Notificaciones' })).getByText('Aviso número 1')).toBeVisible()
  },
})
export const TextoLargo = meta.story({
  args: { title: 'Un título extenso sobre la planificación del Sprint y la Definition of Done del equipo', children: 'Palabra_extremadamente_larga_sin_espacios_para_probar_el_desborde_del_texto_en_la_notificacion ' + 'Más texto. '.repeat(10), onClose: () => {} },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: TodosLosColores.input.render })
export const Movil320 = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  args: { onClose: () => {}, actions: <Button size="sm" color="secondary">Ver</Button> },
})
