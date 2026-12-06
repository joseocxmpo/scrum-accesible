import { Route, Routes } from 'react-router-dom'
import preview from '../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { ProveedorTema } from '@/lib/tema'
import { GUIAS } from '@/data/roles'
import { Layout } from './Layout'
import { TextoRico } from './Texto'

// Layout pinta la página con <Outlet />: aquí se le da una ruta hija con contenido de prueba.
function ConLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProveedorTema>
      <Routes>
        <Route element={<Layout />}>
          <Route path="*" element={children} />
        </Route>
      </Routes>
    </ProveedorTema>
  )
}

const meta = preview.meta({
  title: 'Sitio/Layout',
  component: Layout,
  parameters: { layout: 'fullscreen', router: { initialEntries: ['/marco'] } },
})

const guia = GUIAS[0]

const Corto = () => (
  <>
    <h1 className="text-2xl font-bold">{guia.nombre}</h1>
    <p className="mt-2">{guia.corto}</p>
  </>
)

const Largo = () => (
  <>
    <h1 className="text-2xl font-bold">{guia.nombre}</h1>
    <p className="mt-2">{guia.responsabilidad}</p>
    <p className="mt-2">{guia.contexto}</p>
    {guia.momentos.map((m) => (
      <section key={m.momento} className="mt-6">
        <h2 className="text-xl font-semibold">{m.momento}</h2>
        <p className="mt-2"><TextoRico texto={m.queHaces} /></p>
        <p className="mt-2">{m.comoSabes}</p>
      </section>
    ))}
    <h2 className="mt-6 text-xl font-semibold">Lista de revisión</h2>
    <ul className="mt-2 list-disc pl-6">
      {guia.checklist.map((i) => <li key={i}>{i}</li>)}
    </ul>
    {guia.errores.length > 0 && (
      <>
        <h2 className="mt-6 text-xl font-semibold">Errores comunes</h2>
        <ul className="mt-2 list-disc pl-6">
          {guia.errores.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </>
    )}
  </>
)

export const ContenidoCorto = meta.story({
  render: () => <ConLayout><Corto /></ConLayout>,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('navigation', { name: 'Principal' })).toBeVisible()
    await expect(c.getByRole('link', { name: 'El marco' })).toHaveAttribute('aria-current', 'page')
    await expect(c.getByRole('contentinfo')).toBeVisible()
  },
})

export const ContenidoLargo = meta.story({
  render: () => <ConLayout><Largo /></ConLayout>,
})

export const SaltarAlContenidoConTeclado = meta.story({
  render: () => <ConLayout><Corto /></ConLayout>,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    const salto = c.getByRole('link', { name: 'Saltar al contenido' })
    await expect(salto).toHaveFocus()
    await expect(salto).toBeVisible()
  },
})

export const NavegarEntrePaginas = meta.story({
  parameters: { router: { initialEntries: ['/'] } },
  render: () => <ConLayout><Corto /></ConLayout>,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page')
    await userEvent.click(c.getByRole('link', { name: 'Instalación' }))
    await expect(c.getByRole('link', { name: 'Instalación' })).toHaveAttribute('aria-current', 'page')
    // Al cambiar de página el foco pasa al contenido principal.
    await expect(c.getByRole('main')).toHaveFocus()
  },
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => <ConLayout><Largo /></ConLayout>,
})

export const Movil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => <ConLayout><Largo /></ConLayout>,
  play: async () => {
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth)
  },
})

export const Movil320Oscuro = meta.story({
  globals: { tema: 'oscuro', viewport: { value: 'mobile1', isRotated: false } },
  render: () => <ConLayout><Corto /></ConLayout>,
})
