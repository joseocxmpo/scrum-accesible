import preview from '../../../.storybook/preview'
import { expect, within } from 'storybook/test'

/*
 * Muestra los tokens de Untitled UI que usa el sitio (src/styles/theme.css):
 * escala de marca (#E85002), colores semánticos, tipografía (Inter) y radios.
 * Los colores se leen de las variables CSS, no se escriben a mano.
 */

const ESCALA = [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

/** Valores de la escala `brand` de theme.css, solo para mostrarlos como texto. */
const HEX: Record<(typeof ESCALA)[number], string> = {
  25: '#FEF9F7',
  50: '#FFF1ED',
  100: '#FEE3DA',
  200: '#FBCBBA',
  300: '#F9AB90',
  400: '#F48761',
  500: '#ED622D',
  600: '#E85002',
  700: '#C44300',
  800: '#902E00',
  900: '#6B2001',
  950: '#3A0D00',
}

const SEMANTICOS: { nombre: string; variable: string }[] = [
  { nombre: 'Texto principal', variable: '--color-text-primary' },
  { nombre: 'Texto secundario', variable: '--color-text-secondary' },
  { nombre: 'Texto terciario', variable: '--color-text-tertiary' },
  { nombre: 'Texto de marca', variable: '--color-text-brand-secondary' },
  { nombre: 'Texto de error', variable: '--color-text-error-primary' },
  { nombre: 'Fondo principal', variable: '--color-bg-primary' },
  { nombre: 'Fondo secundario', variable: '--color-bg-secondary' },
  { nombre: 'Fondo de marca (botón)', variable: '--color-bg-brand-solid' },
  { nombre: 'Fondo de error (botón)', variable: '--color-bg-error-solid' },
  { nombre: 'Borde principal', variable: '--color-border-primary' },
  { nombre: 'Borde de marca', variable: '--color-border-brand' },
  { nombre: 'Borde de error', variable: '--color-border-error' },
  { nombre: 'Anillo de foco', variable: '--color-focus-ring' },
]

const TAMANOS = ['xs', 'sm', 'md', 'lg', 'xl', 'display-xs', 'display-sm', 'display-md'] as const
const RADIOS = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', 'full'] as const

const caja = 'flex flex-col gap-8 p-6'
const titulo = 'mb-3 text-lg font-semibold'

function Panel({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <section
      aria-label={oscuro ? 'Tokens en tema oscuro' : 'Tokens en tema claro'}
      className={`${oscuro ? 'dark ' : ''}${caja}`}
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <h2 className="text-display-xs font-semibold">{oscuro ? 'Tema oscuro' : 'Tema claro'}</h2>

      <div>
        <h3 className={titulo}>Escala de marca (#E85002)</h3>
        <p className="mb-3 text-md">
          Color de marca: <strong>#E85002</strong> (brand-600). Botón primario y texto de marca sobre fondo claro:
          brand-700, #C44300.
        </p>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-12">
          {ESCALA.map((n) => (
            <li key={n} className="flex flex-col gap-1 text-sm">
              <span
                className="h-12 rounded-md border"
                style={{ background: `var(--color-brand-${n})`, borderColor: 'var(--color-border-primary)' }}
                aria-hidden="true"
              />
              <span>brand-{n}</span>
              <code style={{ color: 'var(--color-text-secondary)' }}>{HEX[n]}</code>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className={titulo}>Colores semánticos</h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SEMANTICOS.map(({ nombre, variable }) => (
            <li key={variable} className="flex items-center gap-3 text-sm">
              <span
                className="size-8 shrink-0 rounded-md border"
                style={{ background: `var(${variable})`, borderColor: 'var(--color-border-primary)' }}
                aria-hidden="true"
              />
              <span>
                {nombre}
                <br />
                <code style={{ color: 'var(--color-text-secondary)' }}>{variable}</code>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className={titulo}>Texto sobre fondo de marca</h3>
        <p
          className="inline-block rounded-lg px-4 py-2 text-md font-semibold"
          style={{ background: 'var(--color-bg-brand-solid)', color: 'var(--color-text-primary_on-brand)' }}
        >
          Texto blanco sobre fondo de marca
        </p>
      </div>

      <div>
        <h3 className={titulo}>Tipografía (Inter)</h3>
        <ul className="flex flex-col gap-2">
          {TAMANOS.map((t) => (
            <li key={t} className={`text-${t}`}>
              <code className="mr-3 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                text-{t}
              </code>
              Accesibilidad en Scrum, 0123456789
            </li>
          ))}
          <li className="text-md font-normal">Regular 400, texto de cuerpo</li>
          <li className="text-md font-medium">Medium 500, etiquetas</li>
          <li className="text-md font-semibold">Semibold 600, títulos</li>
          <li className="text-md font-bold">Bold 700, énfasis</li>
        </ul>
      </div>

      <div>
        <h3 className={titulo}>Radios</h3>
        <ul className="flex flex-wrap gap-4">
          {RADIOS.map((r) => (
            <li key={r} className="flex flex-col items-center gap-1 text-sm">
              <span
                className="size-16 border-2"
                style={{
                  borderRadius: `var(--radius-${r})`,
                  borderColor: 'var(--color-border-brand)',
                  background: 'var(--color-bg-secondary)',
                }}
                aria-hidden="true"
              />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const meta = preview.meta({
  title: 'Diseño/Tokens',
  component: Panel,
  parameters: { layout: 'fullscreen' },
})

/** Sigue el tema de la barra de Storybook. */
export const Tokens = meta.story({
  render: () => <Panel />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Escala de marca (#E85002)')).toBeVisible()
  },
})

export const Claro = meta.story({
  globals: { tema: 'claro' },
  render: () => <Panel />,
})

export const Oscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => <Panel />,
})

/** Los dos modos juntos para comparar. El segundo panel fuerza la clase `dark`. */
export const ClaroYOscuro = meta.story({
  render: () => (
    <>
      <Panel />
      <Panel oscuro />
    </>
  ),
})
