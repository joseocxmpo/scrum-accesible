import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import { Flag01, User01 } from '@untitledui/icons'
import { Button } from '@/components/ui/untitled/button'
import { ProgressSteps, type ProgressStep } from './progress-steps'

const pasos: ProgressStep[] = [
  { id: '1', title: 'Planificación', description: 'Meta del Sprint' },
  { id: '2', title: 'Desarrollo', description: 'Historias en curso' },
  { id: '3', title: 'Revisión', description: 'Con el Product Owner' },
  { id: '4', title: 'Retrospectiva', description: 'Mejoras del equipo' },
]

const meta = preview.meta({
  title: 'Librería (propios)/ProgressSteps',
  component: ProgressSteps,
  args: { steps: pasos, current: 1 },
  decorators: [(Story) => <div className="max-w-3xl p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const lista = within(canvasElement).getByRole('list', { name: 'Progreso del flujo' })
    const items = within(lista).getAllByRole('listitem')
    await expect(items.length).toBe(4)
    await expect(items[1]).toHaveAttribute('aria-current', 'step')
    await expect(items[0]).toHaveTextContent('Completado')
    await expect(items[3]).toHaveTextContent('Pendiente')
  },
})
export const Vertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'step')
  },
})
export const PrimerPaso = meta.story({ args: { current: 0 } })
export const TodosCompletados = meta.story({
  args: { current: 4 },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[aria-current="step"]')).toBeNull()
  },
})
export const ConIconos = meta.story({ args: { steps: pasos.map((p, i) => ({ ...p, icon: i % 2 ? Flag01 : User01 })) } })
export const SinDescripcion = meta.story({ args: { steps: pasos.map(({ description: _d, ...p }) => p), orientation: 'vertical' } })
export const TextoLargo = meta.story({
  args: { steps: pasos.map((p) => ({ ...p, title: p.title + ' con un nombre extremadamente largo del paso', description: 'Descripción_muy_larga_sin_espacios_para_probar_el_desborde_del_texto' })) },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' } })
export const TemaOscuroVertical = meta.story({ globals: { tema: 'oscuro' }, args: { orientation: 'vertical' } })
export const Movil320 = meta.story({ decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>] })
export const Movil320Vertical = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  args: { orientation: 'vertical' },
})
export const AvanzarConTeclado = meta.story({
  render: function Render(args) {
    const [n, setN] = useState(0)
    return (
      <>
        <ProgressSteps {...args} current={n} />
        <div className="mt-6"><Button onPress={() => setN(Math.min(n + 1, 4))}>Siguiente paso</Button></div>
      </>
    )
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await expect(c.getAllByRole('listitem')[1]).toHaveAttribute('aria-current', 'step')
  },
})
