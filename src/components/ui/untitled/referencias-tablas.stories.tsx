/*
 * Referencias (Untitled): tablas y estados vacíos tal como los arma table.demo.tsx de Untitled UI React
 * (MIT, commit bff7606f): divisor de línea, filas alternadas, compacta, y los estados "sin resultados",
 * "algo salió mal", "primera integración", "invitar a la primera persona" y "sin conexión".
 * Datos inventados en español.
 */
import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { AlertTriangle, Plus, SearchLg, UploadCloud02, UserPlus01, WifiOff } from '@untitledui/icons'
import { TableCard } from './table'
import { EmptyState } from './empty-state'
import { Button } from './button'
import { Input } from './input'
import { DropdownIconSimple } from './dropdown-icon-simple'
import { TablaEquipo } from './ejemplos-tabla'

const meta = preview.meta({
  title: 'Referencias (Untitled)/Tablas',
  parameters: { layout: 'padded' },
})

export const DivisorDeLinea = meta.story({ render: () => <TablaEquipo /> })
export const FilasAlternadas = meta.story({ render: () => <TablaEquipo variante="alternada" /> })
export const Compacta = meta.story({ render: () => <TablaEquipo size="sm" /> })
export const SinSeleccionDivisor = meta.story({ render: () => <TablaEquipo seleccion="none" /> })
export const SinSeleccionAlternada = meta.story({ render: () => <TablaEquipo seleccion="none" variante="alternada" /> })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <TablaEquipo /> })

const Vacio = ({ titulo, descripcion, icono: Icono, pie, color = 'gray' as const, buscar }: { titulo: string; descripcion: string; icono: typeof SearchLg; pie: React.ReactNode; color?: 'gray' | 'warning' | 'brand'; buscar?: string }) => (
  <TableCard.Root>
    <TableCard.Header title="Integrantes del equipo" badge="0 personas" description="Personas con acceso al proyecto." contentTrailing={<div className="absolute top-5 right-4 md:right-6"><DropdownIconSimple /></div>} />
    {buscar && (
      <div className="flex gap-3 border-b border-secondary px-4 py-3 md:px-6">
        <Input shortcut className="min-w-0 md:w-70" size="sm" aria-label="Buscar personas" placeholder="Buscar" icon={SearchLg} defaultValue={buscar} />
      </div>
    )}
    <div className="flex items-center justify-center overflow-hidden px-8 py-20">
      <EmptyState size="sm">
        <EmptyState.Header pattern="none">
          <EmptyState.FeaturedIcon color={color} theme="modern-neue" icon={Icono} />
        </EmptyState.Header>
        <EmptyState.Content>
          <EmptyState.Title>{titulo}</EmptyState.Title>
          <EmptyState.Description>{descripcion}</EmptyState.Description>
        </EmptyState.Content>
        <EmptyState.Footer>{pie}</EmptyState.Footer>
      </EmptyState>
    </div>
  </TableCard.Root>
)

export const SinResultados = meta.story({
  render: () => (
    <Vacio
      icono={SearchLg}
      buscar="Zacarías"
      titulo="No se encontraron personas"
      descripcion="Tu búsqueda «Zacarías» no coincide con nadie. Prueba con otro nombre o agrega a la persona."
      pie={<><Button size="sm" color="secondary">Limpiar búsqueda</Button><Button size="sm" iconLeading={Plus}>Agregar persona</Button></>}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('No se encontraron personas')).toBeVisible()
  },
})
export const AlgoSalioMal = meta.story({
  render: () => (
    <Vacio
      icono={AlertTriangle}
      color="warning"
      titulo="Algo salió mal"
      descripcion="No pudimos cargar a las personas. Vuelve a intentarlo en un momento."
      pie={<><Button size="sm" color="secondary">Reintentar</Button><Button size="sm" iconLeading={UploadCloud02}>Importar</Button></>}
    />
  ),
})
export const InvitarALaPrimeraPersona = meta.story({
  render: () => (
    <Vacio
      icono={UserPlus01}
      color="brand"
      titulo="Aún no hay personas"
      descripcion="Invita a la primera persona para que empiece a trabajar con el equipo."
      pie={<Button size="sm" iconLeading={UserPlus01}>Invitar persona</Button>}
    />
  ),
})
export const SinConexion = meta.story({
  render: () => (
    <Vacio
      icono={WifiOff}
      titulo="Sin conexión"
      descripcion="Revisa tu conexión a internet y vuelve a intentarlo."
      pie={<Button size="sm">Reintentar</Button>}
    />
  ),
})
export const SinResultadosTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: SinResultados.input.render })
