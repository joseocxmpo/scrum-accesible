import { TarjetaPantalla } from './componentes/TarjetaPantalla'
import { pantallas } from './rutas'

export function Inicio() {
  return (
    <>
      <h1 className="text-display-xs font-semibold text-(color:--color-text-primary)">Pantallas en exploración</h1>
      {pantallas.length === 0 ? (
        <p className="mt-4 text-tertiary">
          Aún no hay pantallas. Para agregar una, sigue las instrucciones al inicio de lab/rutas.ts.
        </p>
      ) : (
        <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {pantallas.map((p) => (
            <li key={p.ruta}>
              <TarjetaPantalla ruta={p.ruta} titulo={p.titulo} descripcion={p.descripcion} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
