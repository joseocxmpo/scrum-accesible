import preview from '../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { DownloadIcon, PlusIcon } from 'lucide-react'
import { Button } from './button'

const meta = preview.meta({
  title: 'Línea base (shadcn)/Button',
  component: Button,
  args: { children: 'Guardar cambios' },
})

const variantes = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const
const tamanos = ['xs', 'sm', 'default', 'lg'] as const

export const Predeterminado = meta.story({
  play: async ({ canvasElement, args }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Guardar cambios' })
    await userEvent.tab()
    await expect(boton).toHaveFocus()
    await userEvent.click(boton)
    await expect(boton).toBeEnabled()
    void args
  },
})

export const Variantes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {variantes.map((v) => (
        <Button key={v} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
})

export const Tamanos = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {tamanos.map((t) => (
        <Button key={t} size={t}>
          Tamaño {t}
        </Button>
      ))}
    </div>
  ),
})

export const SoloIcono = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button size="icon-xs" aria-label="Agregar tarea (xs)"><PlusIcon /></Button>
      <Button size="icon-sm" aria-label="Agregar tarea (sm)"><PlusIcon /></Button>
      <Button size="icon" aria-label="Agregar tarea"><PlusIcon /></Button>
      <Button size="icon-lg" aria-label="Agregar tarea (lg)"><PlusIcon /></Button>
    </div>
  ),
})

export const ConIcono = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button><DownloadIcon data-icon="inline-start" />Descargar guía</Button>
      <Button variant="outline">Agregar<PlusIcon data-icon="inline-end" /></Button>
    </div>
  ),
})

export const Deshabilitado = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {variantes.map((v) => (
        <Button key={v} variant={v} disabled>
          {v}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const botones = within(canvasElement).getAllByRole('button')
    for (const b of botones) await expect(b).toBeDisabled()
  },
})

export const Invalido = meta.story({
  args: { 'aria-invalid': true, variant: 'outline', children: 'Enviar formulario' },
})

export const TextoLargo = meta.story({
  render: () => (
    <div className="w-64 border border-dashed p-4">
      <Button>Texto muy largo de ejemplo para observar el desborde del botón en un contenedor angosto</Button>
    </div>
  ),
})

export const ComoEnlace = meta.story({
  render: () => (
    <Button asChild variant="link">
      <a href="#contenido">Ir al contenido de ejemplo</a>
    </Button>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: Variantes.input.render,
})
