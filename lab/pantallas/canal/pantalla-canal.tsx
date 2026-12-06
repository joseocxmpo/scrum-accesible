/*
 * Pantalla "Canal del equipo" del design lab. Elige rol y escenario con los controles o con la URL:
 *   ?rol=po|dev|sm   (sin rol = demo sin cuenta)
 *   ?escenario=normal|pendiente|hilo|panel|sprint-cerrado|login|menu
 * Todo es simulado: personas, respuestas y mensajes son inventados y no se guardan.
 * La agrupación por momentos del Sprint es organización propia de la exploración (ver datos.ts).
 */
import { useSearchParams } from "react-router-dom"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/untitled/button-group"
import { CanalDelEquipo, type CanalProps } from "./canal"
import type { Persona } from "./tipos"

const PERSONAS: Record<string, Persona> = {
  po: { nombre: "Marisol Ejemplo", rol: "PO" },
  dev: { nombre: "Tomás Ejemplo", rol: "Developers" },
  sm: { nombre: "Lucía Ejemplo", rol: "SM" },
}

const ROLES_URL = [
  { id: "ninguno", nombre: "Sin cuenta (demo)" },
  { id: "po", nombre: "Product Owner" },
  { id: "dev", nombre: "Developers" },
  { id: "sm", nombre: "Scrum Master" },
]

const ESCENARIOS: { id: string; nombre: string; props: CanalProps }[] = [
  { id: "normal", nombre: "Sprint 4", props: {} },
  { id: "pendiente", nombre: "Pendiente de mí", props: { filtroInicial: "pendiente" } },
  { id: "hilo", nombre: "Hilo abierto", props: { hiloInicial: "s4" } },
  { id: "panel", nombre: "Panel del marco", props: { practicaInicial: "P01" } },
  { id: "sprint-cerrado", nombre: "Sprint cerrado", props: { vistaInicial: "s3" } },
  { id: "login", nombre: "Entrar", props: { loginInicial: true } },
  { id: "menu", nombre: "Menú (ventana angosta)", props: { menuInicial: true } },
]

export function CanalPantalla({ escenarioFijo }: { escenarioFijo?: string }) {
  const [params, setParams] = useSearchParams()
  const rol = params.get("rol") ?? "ninguno"
  const escenarioId = escenarioFijo ?? params.get("escenario") ?? "normal"
  const rolValido = ROLES_URL.some((r) => r.id === rol) ? rol : "ninguno"
  const escenario = ESCENARIOS.find((e) => e.id === escenarioId) ?? ESCENARIOS[0]

  const cambiar = (clave: string, valor: string) => {
    const nuevos = new URLSearchParams(params)
    nuevos.set(clave, valor)
    setParams(nuevos, { replace: true })
  }

  return (
    <>
      <h1 className="text-2xl font-semibold">Canal del equipo</h1>
      <p className="mt-1 text-sm text-tertiary">
        Exploración. Todo es simulado: nombres, respuestas y mensajes son inventados y no se guardan. La agrupación por
        momentos del Sprint es organización propia de la exploración, pendiente de validar en la tesis.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        <div className="flex min-w-0 max-w-full flex-col gap-1.5">
          <span id="etiqueta-rol-lab" className="text-sm font-medium text-secondary">Rol</span>
          <ButtonGroup
            aria-labelledby="etiqueta-rol-lab"
            size="sm"
            className="max-w-full flex-wrap"
            selectedKeys={[rolValido]}
            disallowEmptySelection
            onSelectionChange={(k) => { const v = [...k][0]; if (v) cambiar("rol", String(v)) }}
          >
            {ROLES_URL.map((r) => <ButtonGroupItem key={r.id} id={r.id}>{r.nombre}</ButtonGroupItem>)}
          </ButtonGroup>
        </div>
        {!escenarioFijo && (
          <div className="flex min-w-0 max-w-full flex-col gap-1.5">
            <span id="etiqueta-escenario-lab" className="text-sm font-medium text-secondary">Escenario</span>
            <ButtonGroup
              aria-labelledby="etiqueta-escenario-lab"
              size="sm"
              className="max-w-full flex-wrap"
              selectedKeys={[escenario.id]}
              disallowEmptySelection
              onSelectionChange={(k) => { const v = [...k][0]; if (v) cambiar("escenario", String(v)) }}
            >
              {ESCENARIOS.map((e) => <ButtonGroupItem key={e.id} id={e.id}>{e.nombre}</ButtonGroupItem>)}
            </ButtonGroup>
          </div>
        )}
      </div>
      <div className="mt-4">
        {/* key: al cambiar rol o escenario se reinicia el estado simulado. */}
        <CanalDelEquipo
          key={`${rolValido}-${escenario.id}`}
          personaInicial={PERSONAS[rolValido] ?? null}
          {...(escenarioFijo ? ESCENARIOS.find((e) => e.id === escenarioFijo)?.props : escenario.props)}
        />
      </div>
    </>
  )
}

export default function Canal() {
  return <CanalPantalla />
}
