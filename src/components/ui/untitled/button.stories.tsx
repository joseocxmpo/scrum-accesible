import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Check, Plus, Send01 } from '@untitledui/icons'
import { Button } from './button'

const meta = preview.meta({
  title: 'Librería (Untitled)/Button',
  component: Button,
  args: { children: 'Aprobar' },
})

function ContadorDePulsaciones() {
  const [n, setN] = useState(0)
  return (
    <div className="p-4">
      <Button onPress={() => setN(n + 1)}>Pulsado {n} veces</Button>
    </div>
  )
}

const colores = ['primary', 'secondary', 'tertiary', 'link-color', 'link-gray', 'primary-destructive', 'secondary-destructive', 'tertiary-destructive', 'link-destructive'] as const
const tamanos = ['xs', 'sm', 'md', 'lg', 'xl'] as const

export const Predeterminado = meta.story({
  args: { onPress: fn() },
  play: async ({ canvasElement, args }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Aprobar' })
    await userEvent.tab()
    await expect(boton).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await userEvent.click(boton)
    await expect(args.onPress).toHaveBeenCalledTimes(3)
  },
})

export const Variantes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {colores.map((c) => (
        <Button key={c} color={c}>
          {c}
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
          {t}
        </Button>
      ))}
    </div>
  ),
})

export const ConIcono = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button iconLeading={Check}>Aprobar</Button>
      <Button color="secondary" iconTrailing={Send01}>
        Enviar
      </Button>
      <Button color="tertiary" iconLeading={Plus}>
        Nuevo hilo
      </Button>
    </div>
  ),
})

/** Solo icono: obliga a dar nombre accesible con aria-label. */
export const SoloIcono = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {tamanos.map((t) => (
        <Button key={t} size={t} color="secondary" iconLeading={Plus} aria-label={`Agregar (${t})`} />
      ))}
      <Button color="tertiary" iconLeading={Plus} aria-label="Agregar, terciario" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Agregar (md)' })
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button', { name: 'Agregar (xs)' })).toHaveFocus()
    await expect(boton).toBeEnabled()
  },
})

export const Deshabilitado = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button isDisabled>Primario</Button>
      <Button color="secondary" isDisabled>
        Secundario
      </Button>
      <Button color="tertiary" isDisabled>
        Terciario
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const botones = within(canvasElement).getAllByRole('button')
    for (const b of botones) await expect(b).toBeDisabled()
    await userEvent.tab()
    await expect(botones[0]).not.toHaveFocus()
  },
})

export const Cargando = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button isLoading>Enviando</Button>
      <Button isLoading showTextWhileLoading color="secondary">
        Enviando
      </Button>
    </div>
  ),
})

export const Hover = meta.story({
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Aprobar' }))
  },
})

export const FocoVisible = meta.story({
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(within(canvasElement).getByRole('button', { name: 'Aprobar' })).toHaveFocus()
  },
})

export const Activo = meta.story({
  render: () => <ContadorDePulsaciones />,
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button')
    await userEvent.click(boton)
    await expect(boton).toHaveTextContent('Pulsado 1 veces')
  },
})

export const TextoLargo = meta.story({
  render: () => (
    <div className="w-48 p-4">
      <Button className="w-full">Pedir cambios a la publicación del Product Owner sobre criterios de aceptación</Button>
    </div>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {colores.map((c) => (
        <Button key={c} color={c}>
          {c}
        </Button>
      ))}
      <Button isDisabled>Deshabilitado</Button>
    </div>
  ),
})

export const Movil320 = meta.story({
  render: () => (
    <div className="w-[320px] p-2">
      <Button className="w-full" iconLeading={Check}>
        Aprobar
      </Button>
    </div>
  ),
})
