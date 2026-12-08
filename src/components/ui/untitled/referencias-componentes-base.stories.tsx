/*
 * Referencias (Untitled): catálogos tal como los muestran featured-icon.demo, progress-indicators.demo,
 * checkbox.demo, toggle.demo y tags.demo de Untitled UI React (MIT, commit bff7606f), con textos inventados en español.
 */
import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { AlertTriangle, CheckCircle, HelpCircle, InfoCircle, Server01, XCircle } from '@untitledui/icons'
import { FeaturedIcon } from './featured-icon'
import { ProgressBar } from './progress-indicators'
import { ProgressBarCircle, ProgressBarHalfCircle } from './progress-circles'
import { Checkbox } from './checkbox'
import { Toggle } from './toggle'
import { Tag, TagGroup, TagList } from './tags'

const meta = preview.meta({
  title: 'Referencias (Untitled)/Componentes base',
  parameters: { layout: 'padded' },
})

const Bloque = ({ titulo, children }: { titulo: string; children: React.ReactNode }) => (
  <section aria-label={titulo} className="flex flex-col gap-3 rounded-xl border border-secondary p-5">
    <h2 className="text-sm font-semibold text-(color:--color-text-primary)">{titulo}</h2>
    {children}
  </section>
)

const temas = ['light', 'gradient', 'dark', 'outline', 'modern', 'modern-neue'] as const

const IconosDestacados = () => (
  <div className="grid max-w-4xl gap-4 md:grid-cols-2">
    {temas.map((theme) => (
      <Bloque key={theme} titulo={`Tema ${theme}`}>
        <div className="flex items-center gap-3">
          <FeaturedIcon theme={theme} color="brand" size="lg" icon={Server01} />
          <FeaturedIcon theme={theme} color="gray" size="lg" icon={HelpCircle} />
          <FeaturedIcon theme={theme} color="success" size="lg" icon={CheckCircle} />
          <FeaturedIcon theme={theme} color="warning" size="lg" icon={AlertTriangle} />
          <FeaturedIcon theme={theme} color="error" size="lg" icon={XCircle} />
        </div>
      </Bloque>
    ))}
    <Bloque titulo="Con texto al lado">
      <div className="flex items-start gap-3">
        <FeaturedIcon theme="light" color="brand" size="md" icon={InfoCircle} />
        <div>
          <p className="text-sm font-semibold text-(color:--color-text-primary)">Datos de ejemplo</p>
          <p className="text-sm text-tertiary">El significado va en el texto; el ícono solo acompaña.</p>
        </div>
      </div>
    </Bloque>
  </div>
)
export const IconoDestacado = meta.story({ render: () => <IconosDestacados /> })
export const IconoDestacadoTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <IconosDestacados /> })

const Progreso = () => (
  <div className="grid max-w-3xl gap-4">
    <Bloque titulo="Barras de progreso">
      <div className="flex flex-col gap-8 pt-8 pb-8">
        <ProgressBar value={40} aria-label="Avance, sin texto" />
        <ProgressBar value={40} labelPosition="right" aria-label="Avance, texto a la derecha" />
        <ProgressBar value={40} labelPosition="bottom" aria-label="Avance, texto abajo" />
        <ProgressBar value={40} labelPosition="top-floating" aria-label="Avance, texto flotante arriba" />
        <ProgressBar value={40} labelPosition="bottom-floating" aria-label="Avance, texto flotante abajo" />
      </div>
    </Bloque>
    <Bloque titulo="Círculos">
      <div className="flex flex-wrap items-end gap-8">
        <ProgressBarCircle value={70} size="xxs" aria-label="Círculo xxs" />
        <ProgressBarCircle value={70} size="xs" aria-label="Círculo xs" />
        <ProgressBarCircle value={70} size="sm" label="Completado" />
        <ProgressBarCircle value={70} size="md" label="Completado" />
        <ProgressBarCircle value={70} size="lg" label="Completado" />
        <ProgressBarHalfCircle value={70} size="sm" aria-label="Semicírculo sm" />
        <ProgressBarHalfCircle value={70} size="lg" label="Completado" />
      </div>
    </Bloque>
  </div>
)
export const IndicadoresDeProgreso = meta.story({
  render: () => <Progreso />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole('progressbar').length).toBeGreaterThan(8)
  },
})
export const IndicadoresDeProgresoTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Progreso /> })

const Controles = () => (
  <div className="grid max-w-4xl gap-4 md:grid-cols-2">
    <Bloque titulo="Casillas sm">
      <Checkbox label="Recordarme" hint="Guarda mis datos de acceso." />
      <Checkbox label="Recordarme" defaultSelected />
      <Checkbox label="Recordarme" isIndeterminate />
      <Checkbox label="Recordarme" isDisabled />
      <Checkbox label="Recordarme" isDisabled defaultSelected />
    </Bloque>
    <Bloque titulo="Casillas md">
      <Checkbox size="md" label="Recordarme" hint="Guarda mis datos de acceso." />
      <Checkbox size="md" label="Recordarme" defaultSelected />
      <Checkbox size="md" label="Recordarme" isIndeterminate />
      <Checkbox size="md" label="Recordarme" isDisabled />
      <Checkbox size="md" label="Recordarme" isDisabled defaultSelected />
    </Bloque>
    <Bloque titulo="Interruptores sm">
      <Toggle label="Avisos por correo" hint="Te escribimos al cambiar el sprint." />
      <Toggle label="Avisos por correo" defaultSelected />
      <Toggle label="Avisos por correo" isDisabled />
      <Toggle label="Avisos por correo" isDisabled defaultSelected />
    </Bloque>
    <Bloque titulo="Interruptores delgados md">
      <Toggle slim size="md" label="Avisos por correo" hint="Te escribimos al cambiar el sprint." />
      <Toggle slim size="md" label="Avisos por correo" defaultSelected />
      <Toggle slim size="md" label="Avisos por correo" isDisabled />
    </Bloque>
  </div>
)
export const CasillasEInterruptores = meta.story({ render: () => <Controles /> })
export const CasillasEInterruptoresTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Controles /> })

const etiquetas = [
  { id: 'a11y', label: 'Accesibilidad' },
  { id: 'sprint', label: 'Sprint', dot: true },
  { id: 'backlog', label: 'Backlog', count: 5 },
]
const Etiquetas = () => (
  <div className="grid max-w-3xl gap-4">
    {([
      ['Predeterminadas', 'none', false],
      ['Con botón para quitar', 'none', true],
      ['Con casilla', 'multiple', false],
      ['Con casilla y botón para quitar', 'multiple', true],
    ] as const).map(([titulo, modo, cerrable]) => (
      <Bloque key={titulo} titulo={titulo}>
        <TagGroup label={titulo} size="md" selectionMode={modo} onRemove={cerrable ? () => {} : undefined}>
          <TagList className="flex flex-wrap gap-3" items={etiquetas.map((e) => ({ ...e, onClose: cerrable ? () => {} : undefined }))}>
            {(item) => <Tag {...item}>{item.label}</Tag>}
          </TagList>
        </TagGroup>
      </Bloque>
    ))}
  </div>
)
export const ConjuntosDeEtiquetas = meta.story({ render: () => <Etiquetas /> })
export const EtiquetasTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Etiquetas /> })
