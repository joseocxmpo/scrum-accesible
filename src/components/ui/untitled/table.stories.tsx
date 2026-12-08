import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Plus, SearchLg } from '@untitledui/icons'
import { Table, TableCard } from './table'
import { Button } from './button'
import { Input } from './input'
import { EmptyState } from './empty-state'
import { TablaEquipo } from './ejemplos-tabla'

const meta = preview.meta({
  title: 'Librería (Untitled)/Table',
  component: Table,
  parameters: { layout: 'padded' },
})

export const DivisorDeLinea = meta.story({
  render: () => <TablaEquipo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('grid', { name: 'Integrantes del equipo' })).toBeVisible()
    // Orden: clic en el encabezado "Estado" y comprobar aria-sort.
    const estado = c.getByRole('columnheader', { name: /Estado/ })
    await userEvent.click(estado)
    await expect(estado).toHaveAttribute('aria-sort', 'ascending')
    await userEvent.click(estado)
    await expect(estado).toHaveAttribute('aria-sort', 'descending')
  },
})
export const SeleccionConTeclado = meta.story({
  render: () => <TablaEquipo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const casilla = c.getAllByRole('checkbox', { name: /Select|Seleccion/i })[1]
    casilla.focus()
    await userEvent.keyboard(' ')
    await expect(casilla).toBeChecked()
  },
})
export const FilasAlternadas = meta.story({ render: () => <TablaEquipo variante="alternada" /> })
export const Compacta = meta.story({ render: () => <TablaEquipo size="sm" /> })
export const SinSeleccion = meta.story({ render: () => <TablaEquipo seleccion="none" /> })
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: () => <TablaEquipo /> })
export const Movil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => <TablaEquipo seleccion="none" />,
})

/** Sin resultados: la tabla se reemplaza por un estado vacío con acción para limpiar la búsqueda. */
export const SinResultados = meta.story({
  render: () => (
    <TableCard.Root>
      <TableCard.Header
        title="Integrantes del equipo"
        badge="0 personas"
        description="Busca personas por nombre o por rol."
        contentTrailing={<Button size="sm" iconLeading={Plus}>Agregar persona</Button>}
      />
      <div className="flex flex-wrap gap-3 border-b border-secondary px-4 py-3 md:px-6">
        <Input className="min-w-0 md:w-70" size="sm" aria-label="Buscar personas" placeholder="Buscar" icon={SearchLg} defaultValue="Zacarías" />
      </div>
      <div className="flex items-center justify-center overflow-hidden px-8 py-20">
        <EmptyState size="sm">
          <EmptyState.Header pattern="none">
            <EmptyState.FeaturedIcon color="gray" theme="modern-neue" />
          </EmptyState.Header>
          <EmptyState.Content>
            <EmptyState.Title>No se encontraron personas</EmptyState.Title>
            <EmptyState.Description>Tu búsqueda «Zacarías» no coincide con nadie. Prueba con otro nombre o agrega a la persona.</EmptyState.Description>
          </EmptyState.Content>
          <EmptyState.Footer>
            <Button size="sm" color="secondary">Limpiar búsqueda</Button>
            <Button size="sm" iconLeading={Plus}>Agregar persona</Button>
          </EmptyState.Footer>
        </EmptyState>
      </div>
    </TableCard.Root>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('No se encontraron personas')).toBeVisible()
  },
})
