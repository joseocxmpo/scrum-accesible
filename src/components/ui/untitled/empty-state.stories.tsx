import preview from '../../../../.storybook/preview'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Plus, SearchLg, WifiOff } from '@untitledui/icons'
import { EmptyState } from './empty-state'
import { Button } from './button'

const meta = preview.meta({
  title: 'Librería (Untitled)/EmptyState',
  component: EmptyState,
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div className="py-10"><Story /></div>],
})

const Base = ({ size = 'lg' as 'sm' | 'md' | 'lg', pattern = 'circle' as 'none' | 'circle' | 'square' | 'grid' | 'grid-check', alAgregar = () => {} }) => (
  <EmptyState size={size}>
    <EmptyState.Header pattern={pattern}>
      <EmptyState.FeaturedIcon color="gray" theme="modern" icon={SearchLg} />
    </EmptyState.Header>
    <EmptyState.Content>
      <EmptyState.Title>No se encontraron hilos</EmptyState.Title>
      <EmptyState.Description>Tu búsqueda no coincide con ningún hilo del sprint. Prueba con otra palabra o crea un hilo nuevo.</EmptyState.Description>
    </EmptyState.Content>
    <EmptyState.Footer>
      <Button color="secondary">Limpiar búsqueda</Button>
      <Button iconLeading={Plus} onPress={alAgregar}>Crear hilo</Button>
    </EmptyState.Footer>
  </EmptyState>
)

export const IconoDestacado = meta.story({
  args: { onPress: fn() } as never,
  render: () => <Base />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByText('No se encontraron hilos')).toBeVisible()
    await userEvent.tab()
    await expect(c.getByRole('button', { name: 'Limpiar búsqueda' })).toHaveFocus()
  },
})
export const Mediano = meta.story({ render: () => <Base size="md" /> })
export const Pequeno = meta.story({ render: () => <Base size="sm" pattern="none" /> })
export const PatronCuadricula = meta.story({ render: () => <Base pattern="grid" /> })
export const ConIlustracion = meta.story({
  render: () => (
    <EmptyState>
      <EmptyState.Header pattern="none">
        <EmptyState.Illustration type="box" />
      </EmptyState.Header>
      <EmptyState.Content>
        <EmptyState.Title>Aún no hay hilos</EmptyState.Title>
        <EmptyState.Description>Crea el primer hilo del sprint para empezar.</EmptyState.Description>
      </EmptyState.Content>
      <EmptyState.Footer>
        <Button iconLeading={Plus}>Crear hilo</Button>
      </EmptyState.Footer>
    </EmptyState>
  ),
})
export const ConArchivo = meta.story({
  render: () => (
    <EmptyState>
      <EmptyState.Header pattern="none">
        <EmptyState.FileTypeIcon type="pdf" theme="solid" />
      </EmptyState.Header>
      <EmptyState.Content>
        <EmptyState.Title>Sin documentos</EmptyState.Title>
        <EmptyState.Description>Los documentos del equipo aparecerán aquí.</EmptyState.Description>
      </EmptyState.Content>
    </EmptyState>
  ),
})
export const SinConexion = meta.story({
  render: () => (
    <EmptyState size="md">
      <EmptyState.Header pattern="circle">
        <EmptyState.FeaturedIcon color="warning" theme="light" icon={WifiOff} />
      </EmptyState.Header>
      <EmptyState.Content>
        <EmptyState.Title>Sin conexión</EmptyState.Title>
        <EmptyState.Description>Revisa tu conexión a internet y vuelve a intentarlo.</EmptyState.Description>
      </EmptyState.Content>
      <EmptyState.Footer>
        <Button>Reintentar</Button>
      </EmptyState.Footer>
    </EmptyState>
  ),
})
export const TextoLargo = meta.story({
  render: () => (
    <EmptyState size="md">
      <EmptyState.Header pattern="none">
        <EmptyState.FeaturedIcon color="brand" theme="light" icon={SearchLg} />
      </EmptyState.Header>
      <EmptyState.Content>
        <EmptyState.Title>Un título larguísimo que ocupa varias líneas dentro del estado vacío del tablero</EmptyState.Title>
        <EmptyState.Description>{'Descripción extensa para probar el desborde del texto. '.repeat(6)}</EmptyState.Description>
      </EmptyState.Content>
    </EmptyState>
  ),
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <Base /> })
export const Movil320 = meta.story({ globals: { viewport: { value: 'mobile1', isRotated: false } }, render: () => <Base /> })
