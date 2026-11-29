import { Monitor, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTema, type Tema } from "@/lib/tema"

const NOMBRES: Record<Tema, string> = { sistema: "Sistema", claro: "Claro", oscuro: "Oscuro" }

export function SelectorTema() {
  const { tema, setTema } = useTema()
  const Icono = tema === "claro" ? Sun : tema === "oscuro" ? Moon : Monitor
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="default" className="h-10 min-w-24 gap-2">
          <Icono aria-hidden="true" />
          <span>Tema: {NOMBRES[tema]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Tema de color</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={tema} onValueChange={(v) => setTema(v as Tema)}>
          <DropdownMenuRadioItem value="sistema" className="min-h-10">
            Sistema (según tu dispositivo)
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="claro" className="min-h-10">
            Claro
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oscuro" className="min-h-10">
            Oscuro
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
