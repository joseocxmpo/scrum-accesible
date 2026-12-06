import { Link } from 'react-router-dom'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { pantallas } from './rutas'

export function Inicio() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Pantallas en exploración</h1>
      {pantallas.length === 0 ? (
        <p className="mt-4">
          Aún no hay pantallas. Para agregar una, sigue las instrucciones al inicio de lab/rutas.ts.
        </p>
      ) : (
        <ul className="mt-4 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {pantallas.map((p) => (
            <li key={p.ruta}>
              <Link
                to={`/${p.ruta}`}
                className="block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring"
              >
                <Card className="h-full hover:bg-muted">
                  <CardHeader>
                    <CardTitle>{p.titulo}</CardTitle>
                    <CardDescription>{p.descripcion}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
