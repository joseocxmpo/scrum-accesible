import preview from '../../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { CheckCircle, HelpCircle } from '@untitledui/icons'
import { FeaturedIcon } from './featured-icon'

const temas = ['light', 'gradient', 'dark', 'outline', 'modern', 'modern-neue'] as const
const colores = ['brand', 'gray', 'success', 'warning', 'error'] as const

const meta = preview.meta({
  title: 'Librería (Untitled)/FeaturedIcon',
  component: FeaturedIcon,
  args: { icon: HelpCircle, color: 'brand', theme: 'light', size: 'md' },
  parameters: { layout: 'centered' },
})

/** Decorativo: el ícono va oculto a lectores de pantalla; el significado debe estar en el texto de al lado. */
export const Predeterminado = meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('img')).toBeNull()
  },
})
export const TodosLosTemasYColores = meta.story({
  render: () => (
    <div className="flex flex-col gap-4">
      {temas.map((theme) => (
        <div key={theme} className="flex items-center gap-4">
          {colores.map((color) => (
            <FeaturedIcon key={color} theme={theme} color={color} size="lg" icon={CheckCircle} />
          ))}
        </div>
      ))}
    </div>
  ),
})
export const Tamanos = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <FeaturedIcon key={size} size={size} color="brand" theme="light" icon={CheckCircle} />
      ))}
    </div>
  ),
})
export const TemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: TodosLosTemasYColores.input.render })
