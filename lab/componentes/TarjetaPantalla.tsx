/*
 * Pieza EXCLUSIVA del design lab: la librería Untitled aún no tiene Card.
 * No usar en el sitio; solo usa tokens de Untitled (nada de shadcn).
 * Si la librería agrega Card, se reemplaza por esa.
 */
import { Link } from 'react-router-dom'

interface Props {
  ruta: string
  titulo: string
  descripcion: string
}

export function TarjetaPantalla({ ruta, titulo, descripcion }: Props) {
  return (
    <Link
      to={`/${ruta}`}
      className="flex h-full flex-col gap-1 rounded-xl bg-(color:--color-bg-primary) p-5 shadow-xs ring-1 ring-secondary outline-brand ring-inset transition duration-100 ease-linear hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="text-md font-semibold text-(color:--color-text-primary)">{titulo}</span>
      <span className="text-sm text-tertiary">{descripcion}</span>
    </Link>
  )
}
