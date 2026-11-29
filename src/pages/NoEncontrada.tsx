import { Link } from "react-router-dom"
import { useTituloPagina } from "@/lib/titulo"

export default function NoEncontrada() {
  useTituloPagina("Página no encontrada")
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Página no encontrada</h1>
      <p className="mt-3">
        Esta dirección no existe.{" "}
        <Link to="/" className="underline hover:no-underline">
          Volver al inicio
        </Link>
        .
      </p>
    </article>
  )
}
