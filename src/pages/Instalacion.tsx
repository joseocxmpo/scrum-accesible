import { Download, TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Bloque } from "@/components/Texto"
import { DESCARGAS } from "@/data/agentes"
import { base, useTituloPagina } from "@/lib/titulo"

const ESTRUCTURA = `proyecto-del-equipo/
└── .claude/
    ├── agents/
    │   ├── agente-po.md
    │   ├── agente-developers.md
    │   └── agente-sm.md
    └── skills/
        ├── historia-accesible/
        │   └── SKILL.md
        ├── verificacion-accesibilidad/
        │   └── SKILL.md
        ├── dod-retro-accesible/
        │   └── SKILL.md
        └── registro-piloto/
            └── SKILL.md`

const COPIAR = `# 1. Entra al proyecto del equipo
cd ruta/al/proyecto-del-equipo

# 2. Crea las carpetas
mkdir -p .claude/agents \\
  .claude/skills/historia-accesible \\
  .claude/skills/verificacion-accesibilidad \\
  .claude/skills/dod-retro-accesible \\
  .claude/skills/registro-piloto

# 3. Copia los archivos descargados (DESCARGAS = carpeta donde los guardaste,
#    con la misma estructura que public/descargas/ de este repositorio)
DESCARGAS=ruta/a/descargas
cp "$DESCARGAS"/historia-accesible/SKILL.md         .claude/skills/historia-accesible/
cp "$DESCARGAS"/verificacion-accesibilidad/SKILL.md .claude/skills/verificacion-accesibilidad/
cp "$DESCARGAS"/dod-retro-accesible/SKILL.md        .claude/skills/dod-retro-accesible/
cp "$DESCARGAS"/registro-piloto/SKILL.md            .claude/skills/registro-piloto/
cp "$DESCARGAS"/agentes_piloto/agente-*.md          .claude/agents/`

// Comandos como los trae la skill verificacion-accesibilidad (paso 3).
const AXE = `# 1. Descarga un chromedriver de la misma versión que tu Chrome:
npx @puppeteer/browsers install chromedriver@<versión> --path <carpeta>

# 2. Corre axe indicando ese chromedriver (varias URL: sepáralas con espacios, no con comas):
npx @axe-core/cli <url> --chromedriver-path <ruta/al/chromedriver>`
const PA11Y = `npx pa11y <url>

# Para usar también axe:
npx pa11y --runner axe --runner htmlcs <url>`

const MARCA = "Verificado el 2026-11-29 en macOS; puede variar según la versión de Chrome."

export default function Instalacion() {
  useTituloPagina("Instalación")
  const grupos = ["Skills", "Agentes"] as const
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Instalación en el proyecto del equipo</h1>
      <p className="mt-3">
        Cómo copiar las skills y los agentes del piloto a la carpeta <code>.claude/</code> del
        proyecto del equipo, para usarlos con Claude Code.
      </p>

      <Alert className="mt-6 border-2 border-[var(--tipo-b-fg)]">
        <TriangleAlert aria-hidden="true" />
        <AlertTitle className="text-base">Son propuestas, no versiones aprobadas</AlertTitle>
        <AlertDescription className="text-foreground">
          <p>
            Los siete archivos vienen de propuestas_skills/ y se publican sin cambios. Cada uno dice
            “Propuesta (no instalada)”; las skills piden quitar esa frase al instalarlas. La autora
            aprueba las skills; los agentes mencionan marco/marco_v0.1.md, que está en el
            repositorio de la tesis y no en el proyecto del equipo.
          </p>
        </AlertDescription>
      </Alert>

      <section aria-labelledby="estructura" className="mt-10">
        <h2 id="estructura" className="text-2xl font-semibold">Estructura de carpetas</h2>
        <Bloque>{ESTRUCTURA}</Bloque>
      </section>

      <section aria-labelledby="descargas" className="mt-10">
        <h2 id="descargas" className="text-2xl font-semibold">Descargas</h2>
        <p className="mt-2">
          Las cuatro skills se llaman SKILL.md; guarda cada una en la carpeta con su nombre.
        </p>
        {grupos.map((g) => (
          <div key={g} className="mt-6">
            <h3 className="text-xl font-semibold">{g}</h3>
            <ul className="mt-3 space-y-3">
              {DESCARGAS.filter((d) => d.grupo === g).map((d) => (
                <li key={d.ruta} className="rounded-lg border p-4">
                  <a
                    href={`${base}${d.ruta}`}
                    download
                    className="inline-flex min-h-10 items-center gap-2 rounded-md border bg-secondary px-3 py-2 font-medium text-secondary-foreground underline-offset-4 hover:underline"
                  >
                    <Download aria-hidden="true" className="size-4" />
                    Descargar {d.nombre} (Markdown)
                  </a>
                  <p className="mt-2 text-sm">
                    Destino: <code className="break-all">{d.destino}</code>. La usa: {d.usa}.
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="pasos" className="mt-10">
        <h2 id="pasos" className="text-2xl font-semibold">Pasos para copiar</h2>
        <Bloque>{COPIAR}</Bloque>
        <p className="mt-2">
          Los agentes precargan sus skills con el campo <code>skills:</code> de su archivo. Ninguno
          tiene Bash: sugieren comandos y la persona los ejecuta (decisión 2 del diseño, abierta).
        </p>
      </section>

      <section aria-labelledby="herramientas" className="mt-10">
        <h2 id="herramientas" className="text-2xl font-semibold">Comandos de axe-core y pa11y</h2>
        <p className="mt-2">
          Son los mismos comandos del paso 3 de la skill verificacion-accesibilidad. Se probaron
          contra este sitio, servido en local (ver informes/comandos_verificados.md del
          repositorio). Verifícalos en el entorno de cada equipo.{" "}
          <code>npx</code> descarga y ejecuta código desde internet: confirma el nombre exacto del
          paquete.
        </p>
        <h3 className="mt-4 font-semibold">axe-core (CLI)</h3>
        <p className="text-sm text-muted-foreground">
          <strong>{MARCA}</strong> (@axe-core/cli 4.14.1). Sin <code>--chromedriver-path</code>{" "}
          falló porque la versión de chromedriver no coincidía con la de Chrome.
        </p>
        <Bloque>{AXE}</Bloque>
        <h3 className="mt-4 font-semibold">pa11y</h3>
        <p className="text-sm text-muted-foreground">
          <strong>{MARCA}</strong> (pa11y 10.0.0). Funcionó tal cual; requiere el navegador que
          descarga puppeteer. Por defecto solo muestra errores y usa HTML_CodeSniffer.
        </p>
        <Bloque>{PA11Y}</Bloque>
        <p className="mt-2">
          Ningún informe limpio significa conformidad: cada herramienta cubre solo un subconjunto de
          criterios y distintas herramientas difieren. Falta siempre la revisión manual.
        </p>
      </section>
    </article>
  )
}
