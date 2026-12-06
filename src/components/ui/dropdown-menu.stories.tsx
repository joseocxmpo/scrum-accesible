import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './dropdown-menu'
import { Button } from './button'

const meta = {
  title: 'Línea base (shadcn)/DropdownMenu',
  component: DropdownMenu,
  decorators: [(Story) => <div className="min-h-64 p-4"><Story /></div>],
} satisfies Meta<typeof DropdownMenu>
export default meta
type Story = StoryObj<typeof meta>

const Basico = ({ abierto = false }: { abierto?: boolean }) => (
  <DropdownMenu defaultOpen={abierto}>
    <DropdownMenuTrigger asChild>
      <Button variant="outline">Acciones</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-56">
      <DropdownMenuLabel>Mi tarea de ejemplo</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          Editar<DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>Duplicar</DropdownMenuItem>
        <DropdownMenuItem disabled>Archivar (no disponible)</DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">Eliminar</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)

export const Cerrado: Story = {
  render: () => <Basico />,
}

export const AbrirConTeclado: Story = {
  render: () => <Basico />,
  play: async ({ canvasElement }) => {
    const disparador = within(canvasElement).getByRole('button', { name: 'Acciones' })
    await userEvent.tab()
    await expect(disparador).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    const menu = await screen.findByRole('menu')
    await waitFor(() => expect(menu).toBeVisible())
    await expect(disparador).toHaveAttribute('aria-expanded', 'true')
    // Radix enfoca el primer elemento al abrir con teclado.
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /Editar/ })).toHaveFocus())
    await userEvent.keyboard('{ArrowDown}')
    await expect(screen.getByRole('menuitem', { name: 'Duplicar' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
    await expect(disparador).toHaveFocus()
  },
}

export const Abierto: Story = {
  render: () => <Basico abierto />,
}

export const ConCasillasYOpciones: Story = {
  render: function Render() {
    const [ver, setVer] = useState(true)
    const [orden, setOrden] = useState('fecha')
    return (
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Vista</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Mostrar</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={ver} onCheckedChange={setVer}>
            Tareas hechas
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={orden} onValueChange={setOrden}>
            <DropdownMenuRadioItem value="fecha">Fecha</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="nombre">Nombre</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
  play: async () => {
    const casilla = await screen.findByRole('menuitemcheckbox', { name: 'Tareas hechas' })
    await expect(casilla).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Nombre' }))
  },
}

export const ConSubmenu: Story = {
  render: () => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Más</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuItem>Abrir</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Compartir</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Por enlace</DropdownMenuItem>
            <DropdownMenuItem>Por correo de ejemplo</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const TextoLargo: Story = {
  render: () => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Opciones largas</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Una opción con un texto extremadamente largo para probar el desborde</DropdownMenuItem>
        <DropdownMenuItem>Opción corta</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const TemaOscuro: Story = {
  globals: { tema: 'oscuro' },
  render: () => <Basico abierto />,
}
