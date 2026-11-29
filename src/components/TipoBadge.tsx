import type { Tipo } from "@/data/practicas"
import { TIPOS } from "@/data/practicas"
import { cn } from "@/lib/utils"

const ESTILO: Record<Tipo, string> = {
  a: "bg-[var(--tipo-a-bg)] text-[var(--tipo-a-fg)] border-[var(--tipo-a-fg)]",
  mixta: "bg-[var(--tipo-mixta-bg)] text-[var(--tipo-mixta-fg)] border-[var(--tipo-mixta-fg)] border-dashed",
  b: "bg-[var(--tipo-b-bg)] text-[var(--tipo-b-fg)] border-[var(--tipo-b-fg)] border-dotted",
  c: "bg-[var(--tipo-c-bg)] text-[var(--tipo-c-fg)] border-[var(--tipo-c-fg)] border-double border-[3px]",
}

/** Insignia del tipo de respaldo. El texto siempre está presente; el color es redundante. */
export function TipoBadge({ tipo, className }: { tipo: Tipo; className?: string }) {
  const t = TIPOS.find((x) => x.id === tipo)!
  return (
    <span
      className={cn(
        "relative inline-flex items-center rounded-md border px-2 py-0.5 text-sm font-semibold whitespace-nowrap",
        ESTILO[tipo],
        className,
      )}
    >
      <span className="sr-only">Tipo de respaldo: </span>
      {t.etiqueta}
    </span>
  )
}
