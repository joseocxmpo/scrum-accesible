import preview from '../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { COMPONENTES, PLANTILLA_C2 } from '@/data/marco'
import { GUIAS } from '@/data/roles'
import { Bloque, RegionTabla, TextoRico } from './Texto'

const meta = preview.meta({
  title: 'Sitio/Texto',
  component: TextoRico,
})

const conNegritas = GUIAS[0].momentos[0].queHaces
const sinNegritas = GUIAS[0].momentos[0].comoSabes

export const TextoConNegritas = meta.story({
  args: { texto: conNegritas },
  render: (args) => (
    <p className="max-w-prose p-4">
      <TextoRico {...args} />
    </p>
  ),
  play: async ({ canvasElement }) => {
    const negrita = canvasElement.querySelector('strong')
    await expect(negrita).not.toBeNull()
  },
})

export const TextoSinNegritas = meta.story({
  args: { texto: sinNegritas },
  render: TextoConNegritas.input.render,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('strong')).toBeNull()
  },
})

export const TextoVacio = meta.story({
  args: { texto: '' },
  render: (args) => (
    <p className="p-4">
      Antes. <TextoRico {...args} />Después.
    </p>
  ),
})

const tabla = (
  <RegionTabla etiqueta="Componentes del marco">
    <table className="w-full min-w-[36rem] text-sm">
      <caption className="p-3 text-left">Componentes del marco y prácticas que los usan.</caption>
      <thead>
        <tr>
          <th scope="col" className="p-2 text-left">Id</th>
          <th scope="col" className="p-2 text-left">Componente</th>
          <th scope="col" className="p-2 text-left">Contenido</th>
          <th scope="col" className="p-2 text-left">Prácticas</th>
        </tr>
      </thead>
      <tbody>
        {COMPONENTES.map((c) => (
          <tr key={c.id} className="border-t">
            <th scope="row" className="p-2 text-left">{c.id}</th>
            <td className="p-2">{c.nombre}</td>
            <td className="p-2">{c.contenido}</td>
            <td className="p-2">{c.practicas}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </RegionTabla>
)

export const RegionDeTabla = meta.story({
  render: () => <div className="p-4">{tabla}</div>,
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', { name: 'Componentes del marco' })
    await userEvent.tab()
    await expect(region).toHaveFocus()
  },
})

export const RegionDeTablaMovil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: RegionDeTabla.input.render,
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', { name: 'Componentes del marco' })
    await userEvent.tab()
    await expect(region).toHaveFocus()
    // El desplazamiento horizontal queda dentro de la región, no en la página.
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth)
  },
})

export const BloqueDeCodigo = meta.story({
  render: () => (
    <div className="p-4">
      <Bloque>{PLANTILLA_C2}</Bloque>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('pre code')).not.toBeNull()
  },
})

export const BloqueLineaLarga = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => (
    <div className="p-4">
      <Bloque>{'ruta-muy-larga/'.repeat(12) + 'archivo.md'}</Bloque>
    </div>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <div className="space-y-4 p-4">
      <p>
        <TextoRico texto={conNegritas} />
      </p>
      {tabla}
      <Bloque>{PLANTILLA_C2}</Bloque>
    </div>
  ),
})
