import { Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { SelectorTema } from '@/components/SelectorTema'
import { Inicio } from './Inicio'
import { pantallas } from './rutas'

function useTituloDePagina() {
  const { pathname } = useLocation()
  useEffect(() => {
    const ruta = pathname.replace(/^\/|\/$/g, '')
    const pantalla = pantallas.find((p) => p.ruta === ruta)
    document.title = `${pantalla ? pantalla.titulo : ruta === '' ? 'Inicio' : 'No encontrada'} · Design lab`
  }, [pathname])
}

export function App() {
  useTituloDePagina()
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted px-4 py-3">
        <p className="text-sm font-medium text-foreground">
          <Link to="/" className="underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring">
            Design lab
          </Link>{' '}
          · pantallas en exploración, no es el sitio publicado
        </p>
        <SelectorTema />
      </header>
      <main id="contenido" tabIndex={-1} className="mx-auto w-full max-w-6xl p-4 outline-none">
        <Suspense fallback={<p role="status">Cargando pantalla…</p>}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            {pantallas.map(({ ruta, componente: Pantalla }) => (
              <Route key={ruta} path={ruta} element={<Pantalla />} />
            ))}
            <Route
              path="*"
              element={
                <>
                  <h1 className="text-2xl font-semibold">Pantalla no encontrada</h1>
                  <p className="mt-2">
                    <Link to="/" className="underline underline-offset-4">Volver al inicio del lab</Link>
                  </p>
                </>
              }
            />
          </Routes>
        </Suspense>
      </main>
    </>
  )
}
