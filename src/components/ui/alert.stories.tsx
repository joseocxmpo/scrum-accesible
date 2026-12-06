import preview from '../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { InfoIcon, TriangleAlertIcon } from 'lucide-react'
import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert'
import { Button } from './button'

const meta = preview.meta({
  title: 'Línea base (shadcn)/Alert',
  component: Alert,
})

export const Predeterminado = meta.story({
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>Cambios guardados</AlertTitle>
      <AlertDescription>Tu plan de ejemplo se actualizó correctamente.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('alert')).toBeVisible()
  },
})

export const Destructiva = meta.story({
  args: { variant: 'destructive' },
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>No se pudo guardar</AlertTitle>
      <AlertDescription>Revisa tu conexión e inténtalo de nuevo.</AlertDescription>
    </Alert>
  ),
})

export const ConIcono = meta.story({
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
})

export const ConAccion = meta.story({
  render: () => (
    <Alert>
      <AlertTitle>Nueva versión disponible</AlertTitle>
      <AlertDescription>Hay una actualización del material de ejemplo.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">Ver</Button>
      </AlertAction>
    </Alert>
  ),
})

export const SoloTitulo = meta.story({
  render: () => (
    <Alert>
      <AlertTitle>Mensaje breve sin descripción</AlertTitle>
    </Alert>
  ),
})

export const ConEnlace = meta.story({
  render: () => (
    <Alert>
      <AlertTitle>Material de apoyo</AlertTitle>
      <AlertDescription>
        Consulta la <a href="#guia">guía de ejemplo</a> para más detalles.
      </AlertDescription>
    </Alert>
  ),
})

export const TextoLargo = meta.story({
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
})

export const TemaOscuro = meta.story({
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
})
