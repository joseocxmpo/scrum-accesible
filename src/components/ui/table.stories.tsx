import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from './table'

const meta = {
  title: 'Línea base (shadcn)/Table',
  component: Table,
} satisfies Meta<typeof Table>
export default meta
type Story = StoryObj<typeof meta>

const filas = [
  { tarea: 'Definir criterios de aceptación', rol: 'Product Owner', estado: 'Hecha' },
  { tarea: 'Revisar contraste de color', rol: 'Developers', estado: 'En curso' },
  { tarea: 'Preparar la retrospectiva', rol: 'Scrum Master', estado: 'Pendiente' },
]

const tabla = (extra?: { pie?: boolean; seleccionada?: boolean }) => (
  <Table>
    <TableCaption>Tareas de ejemplo del sprint</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Tarea</TableHead>
        <TableHead scope="col">Rol</TableHead>
        <TableHead scope="col">Estado</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {filas.map((f, i) => (
        <TableRow key={f.tarea} data-state={extra?.seleccionada && i === 1 ? 'selected' : undefined}>
          <TableCell>{f.tarea}</TableCell>
          <TableCell>{f.rol}</TableCell>
          <TableCell>{f.estado}</TableCell>
        </TableRow>
      ))}
    </TableBody>
    {extra?.pie && (
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell>3 tareas</TableCell>
        </TableRow>
      </TableFooter>
    )}
  </Table>
)

export const Predeterminado: Story = {
  render: () => tabla(),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('table')).toBeVisible()
    await expect(c.getAllByRole('columnheader')).toHaveLength(3)
    await expect(c.getAllByRole('row')).toHaveLength(4)
  },
}

export const ConPie: Story = { render: () => tabla({ pie: true }) }

export const FilaSeleccionada: Story = { render: () => tabla({ seleccionada: true }) }

export const SinDatos: Story = {
  render: () => (
    <Table>
      <TableCaption>Tareas de ejemplo (sin resultados)</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Tarea</TableHead>
          <TableHead scope="col">Estado</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={2}>No hay tareas para mostrar.</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Movil320: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <div className="w-[320px]">
      {tabla({ pie: true })}
    </div>
  ),
}

export const ContenidoLargo: Story = {
  render: () => (
    <div className="w-[320px]">
      <Table>
        <TableCaption>Tabla con contenido largo</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Descripción</TableHead>
            <TableHead scope="col">Notas</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Una descripción extremadamente larga de una tarea de ejemplo para probar el desplazamiento horizontal</TableCell>
            <TableCell>Notas adicionales igualmente extensas para verificar el comportamiento en pantallas angostas</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}

export const TemaOscuro: Story = {
  globals: { tema: 'oscuro' },
  render: () => tabla({ pie: true, seleccionada: true }),
}
