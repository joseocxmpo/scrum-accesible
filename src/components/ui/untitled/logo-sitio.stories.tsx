import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { LogoSitio, LogoSitioMinimo } from './logo-sitio'

const meta = preview.meta({
  title: 'Librería (Untitled)/LogoSitio',
  component: LogoSitio,
  parameters: { layout: 'centered' },
})

export const Completo = meta.story({
  render: () => <LogoSitio className="h-6" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Scrum Accesible')).toBeVisible()
  },
})
export const Grande = meta.story({ render: () => <LogoSitio className="h-10" /> })
export const SoloMarca = meta.story({ render: () => <LogoSitioMinimo className="size-8" /> })
export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <div className="flex items-center gap-6">
      <LogoSitio className="h-6" />
      <LogoSitioMinimo className="size-8" />
    </div>
  ),
})
