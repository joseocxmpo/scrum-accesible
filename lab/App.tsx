import { Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Badge } from '@/components/ui/untitled/badge'
import { ConmutadorTema } from './componentes/ConmutadorTema'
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-(color:--color-bg-primary) focus:px-4 focus:py-2 focus:text-(color:--color-text-primary) focus:shadow-lg"
      >
        Saltar al contenido
      </a>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-secondary bg-(color:--color-bg-primary) px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="rounded-xs text-md font-semibold text-(color:--color-text-primary) outline-brand focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Design lab
          </Link>
          <Badge type="pill-color" color="gray" size="sm">
            pantallas en exploración · no es el sitio publicado
          </Badge>
        </div>
        <ConmutadorTema />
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
                  <h1 className="text-display-xs font-semibold text-(color:--color-text-primary)">Pantalla no encontrada</h1>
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
