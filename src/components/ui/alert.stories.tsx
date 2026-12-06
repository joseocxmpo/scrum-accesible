import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { InfoIcon, TriangleAlertIcon } from 'lucide-react'
import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert'
import { Button } from './button'

const meta = {
  title: 'Línea base (shadcn)/Alert',
  component: Alert,
} satisfies Meta<typeof Alert>
export default meta
type Story = StoryObj<typeof meta>

export const Predeterminado: Story = {
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>Cambios guardados</AlertTitle>
      <AlertDescription>Tu plan de ejemplo se actualizó correctamente.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toBeVisible()
  },
}

export const Destructiva: Story = {
  args: { variant: 'destructive' },
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>No se pudo guardar</AlertTitle>
      <AlertDescription>Revisa tu conexión e inténtalo de nuevo.</AlertDescription>
    </Alert>
  ),
}

export const ConIcono: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Alert>
        <InfoIcon />
        <AlertTitle>Dato informativo</AlertTitle>
        <AlertDescription>Este mensaje lleva un icono decorativo.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Atención</AlertTitle>
        <AlertDescription>Falta completar un campo obligatorio.</AlertDescription>
      </Alert>
    </div>
  ),
}

export const ConAccion: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Nueva versión disponible</AlertTitle>
      <AlertDescription>Hay una actualización del material de ejemplo.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">Ver</Button>
      </AlertAction>
    </Alert>
  ),
}

export const SoloTitulo: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Mensaje breve sin descripción</AlertTitle>
    </Alert>
  ),
}

export const ConEnlace: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Material de apoyo</AlertTitle>
      <AlertDescription>
        Consulta la <a href="#guia">guía de ejemplo</a> para más detalles.
      </AlertDescription>
    </Alert>
  ),
}

export const TextoLargo: Story = {
  render: () => (
    <div className="w-72">
      <Alert>
        <AlertTitle>Un título bastante largo que debería ajustarse en varias líneas sin desbordar el contenedor</AlertTitle>
        <AlertDescription>
          Descripción extensa de ejemplo. Palabra_larguisima_sin_espacios_para_probar_el_desborde_del_contenido_en_pantallas_pequeñas.
        </AlertDescription>
      </Alert>
    </div>
  ),
}

export const TemaOscuro: Story = {
  globals: { tema: 'oscuro' },
  render: () => (
    <div className="flex flex-col gap-4">
      <Alert>
        <AlertTitle>Tema oscuro, predeterminada</AlertTitle>
        <AlertDescription>Mensaje de ejemplo.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Tema oscuro, destructiva</AlertTitle>
        <AlertDescription>Mensaje de error de ejemplo.</AlertDescription>
      </Alert>
    </div>
  ),
}
