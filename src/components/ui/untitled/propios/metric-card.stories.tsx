import preview from '../../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { AlertCircle, CheckCircle } from '@untitledui/icons'
import { Button } from '@/components/ui/untitled/button'
import { MetricCard } from './metric-card'

const meta = preview.meta({
  title: 'Librería (propios)/MetricCard',
  component: MetricCard,
  args: { title: 'Historias terminadas', value: '24', trend: { value: '12 %', direction: 'sube', tone: 'positivo', label: 'frente al Sprint anterior' } },
  decorators: [(Story) => <div className="max-w-xs p-6"><Story /></div>],
})

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    const grupo = within(canvasElement).getByRole('group', { name: 'Historias terminadas' })
    await expect(grupo).toHaveTextContent('Subió')
    await expect(grupo).toHaveTextContent('12 %')
  },
})
export const TendenciaBajaMala = meta.story({ args: { trend: { value: '8 %', direction: 'baja', tone: 'negativo', label: 'frente al Sprint anterior' } } })
export const TendenciaBajaBuena = meta.story({ args: { title: 'Defectos abiertos', value: '3', trend: { value: '40 %', direction: 'baja', tone: 'positivo', label: 'frente al Sprint anterior' } } })
export const SinCambio = meta.story({ args: { trend: { value: '0 %', direction: 'igual', tone: 'neutro' } } })
export const SinTendencia = meta.story({ args: { trend: undefined, description: 'Meta: 30' } })
export const ConIcono = meta.story({ args: { icon: CheckCircle } })
export const ConAccion = meta.story({
  args: { icon: AlertCircle, action: <Button size="sm" color="link-color" href="#detalle">Ver detalle</Button> },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    await expect(c.getByRole('link', { name: 'Ver detalle' })).toHaveFocus()
  },
})
export const SoloTitulo = meta.story({ args: { trend: undefined } })
export const TextoLargo = meta.story({
  args: { title: 'Historias de usuario terminadas y aceptadas por el Product Owner con su Definition of Done', value: '1.234.567.890.123', trend: { value: '12 %', direction: 'sube', tone: 'positivo', label: 'frente al Sprint anterior del equipo completo de desarrollo' }, action: <Button size="sm" color="link-color" href="#d">Ver detalle</Button> },
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, args: { icon: CheckCircle, action: <Button size="sm" color="link-color" href="#d">Ver detalle</Button> } })
export const TemaOscuroTendenciaBaja = meta.story({ globals: { tema: 'oscuro' }, args: { trend: { value: '8 %', direction: 'baja', tone: 'negativo', label: 'frente al Sprint anterior' } } })
export const Movil320 = meta.story({
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  args: { action: <Button size="sm" color="link-color" href="#d">Ver detalle</Button> },
})
