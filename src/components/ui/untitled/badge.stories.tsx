import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Check } from '@untitledui/icons'
import { Badge, BadgeWithButton, BadgeWithDot, BadgeWithIcon } from './badge'

const meta = preview.meta({
  title: 'Librería (Untitled)/Badge',
  component: Badge,
  args: { children: 'Aprobado', color: 'success' },
})

const colores = ['gray', 'brand', 'error', 'warning', 'success', 'blue', 'indigo', 'purple', 'orange'] as const
const tipos = ['pill-color', 'color', 'modern'] as const
const tamanos = ['sm', 'md', 'lg'] as const

export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Aprobado')).toBeVisible()
  },
})

export const Colores = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {colores.map((c) => (
        <Badge key={c} color={c}>
          {c}
        </Badge>
      ))}
    </div>
  ),
})

export const Tipos = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {tipos.map((t) => (
        <Badge key={t} type={t} color={t === 'modern' ? 'gray' : 'brand'}>
          {t}
        </Badge>
      ))}
    </div>
  ),
})

export const Tamanos = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      {tamanos.map((t) => (
        <Badge key={t} size={t} color="brand">
          {t}
        </Badge>
      ))}
    </div>
  ),
})

/** Estados del canal: el color no es lo único que dice el estado, siempre lleva texto. */
export const EstadosDelCanal = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <BadgeWithDot color="warning">Borrador · decide el Product Owner</BadgeWithDot>
      <BadgeWithIcon color="success" iconLeading={Check}>
        Aprobado
      </BadgeWithIcon>
      <BadgeWithDot color="error">Pidió cambios</BadgeWithDot>
      <Badge color="gray">Planeación</Badge>
      <Badge color="brand" type="color">
        Criterio de aceptación
      </Badge>
    </div>
  ),
})

export const ConBotonQuitar = meta.story({
  render: () => (
    <div className="p-4">
      <BadgeWithButton color="brand" buttonLabel="Quitar filtro Mi rol" onButtonClick={() => {}}>
        Mi rol
      </BadgeWithButton>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const boton = within(canvasElement).getByRole('button', { name: 'Quitar filtro Mi rol' })
    await userEvent.tab()
    await expect(boton).toHaveFocus()
  },
})

export const TextoLargo = meta.story({
  render: () => (
    <div className="w-40 p-4">
      <Badge color="warning" className="max-w-full">
        <span className="truncate">Borrador · decide la persona que hace de Product Owner</span>
      </Badge>
    </div>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: Colores.input.render,
})
