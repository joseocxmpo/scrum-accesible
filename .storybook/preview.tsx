import { useEffect } from 'react'
import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { MemoryRouter } from 'react-router-dom'
// Mismo CSS (Tailwind 4 y tokens) y misma fuente que usa el sitio (src/index.css importa Inter y los tokens de Untitled UI).
import '../src/index.css'

type Tema = 'claro' | 'oscuro'

// Mismo mecanismo que src/lib/tema.ts: clase "dark" en <html> y color-scheme.
function aplicarTema(tema: Tema) {
  const oscuro = tema === 'oscuro'
  document.documentElement.classList.toggle('dark', oscuro)
  document.documentElement.style.colorScheme = oscuro ? 'dark' : 'light'
}

function TemaEnHtml({ tema, children }: { tema: Tema; children: React.ReactNode }) {
  aplicarTema(tema)
  useEffect(() => aplicarTema(tema), [tema])
  return <>{children}</>
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  initialGlobals: { tema: 'claro' },
  globalTypes: {
    tema: {
      description: 'Tema de color del sitio',
      toolbar: {
        title: 'Tema',
        icon: 'circlehollow',
        items: [
          { value: 'claro', title: 'Claro' },
          { value: 'oscuro', title: 'Oscuro' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    // Tema: aplica la clase "dark" en <html>, igual que el sitio.
    (Story, context) => (
      <TemaEnHtml tema={context.globals.tema === 'oscuro' ? 'oscuro' : 'claro'}>
        <div className="bg-background text-foreground">
          <Story />
        </div>
      </TemaEnHtml>
    ),
    // Router opcional: la story lo activa con parameters: { router: {} }
    // o con parameters: { router: { initialEntries: ['/marco'] } }.
    (Story, context) => {
      const router = context.parameters.router as { initialEntries?: string[] } | undefined
      if (!router) return <Story />
      return (
        <MemoryRouter initialEntries={router.initialEntries ?? ['/']}>
          <Story />
        </MemoryRouter>
      )
    },
  ],
  parameters: {
    a11y: { test: 'error' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})
