import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Button } from './button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

const meta = {
  title: 'Línea base (shadcn)/Card',
  component: Card,
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

export const Predeterminado: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Planificación del sprint</CardTitle>
        <CardDescription>Resumen de ejemplo del trabajo de la semana.</CardDescription>
      </CardHeader>
      <CardContent>Tres tareas pendientes y dos en revisión.</CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Planificación del sprint')).toBeVisible()
  },
}

export const Pequena: Story = {
  args: { size: 'sm' },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Tarjeta compacta</CardTitle>
        <CardDescription>Variante de tamaño pequeño.</CardDescription>
      </CardHeader>
      <CardContent>Contenido de ejemplo.</CardContent>
    </Card>
  ),
}

export const ConAccionYPie: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Revisión de historia</CardTitle>
        <CardDescription>Criterios de aceptación de ejemplo.</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">Editar</Button>
        </CardAction>
      </CardHeader>
      <CardContent>La persona usuaria puede navegar solo con teclado.</CardContent>
      <CardFooter>
        <Button size="sm">Aceptar</Button>
      </CardFooter>
    </Card>
  ),
}

export const SoloContenido: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent>Tarjeta sin encabezado ni pie.</CardContent>
    </Card>
  ),
}

export const TextoLargo: Story = {
  render: () => (
    <Card className="w-64">
      <CardHeader>
        <CardTitle>Un título muy largo de ejemplo que se ajusta en varias líneas dentro de la tarjeta</CardTitle>
        <CardDescription>
          Descripción_sin_espacios_extremadamente_larga_para_probar_el_desborde_horizontal_del_texto.
        </CardDescription>
      </CardHeader>
      <CardContent>
        Párrafo extenso de ejemplo. Lorem ipsum en español: este texto se repite para comprobar el comportamiento con mucho contenido. Este texto se repite para comprobar el comportamiento con mucho contenido.
      </CardContent>
    </Card>
  ),
}

export const TemaOscuro: Story = {
  globals: { tema: 'oscuro' },
  render: ConAccionYPie.render,
}
