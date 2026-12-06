/*
 * Referencias (Untitled): las composiciones de navegación de aplicación tal como las arma Untitled UI
 * (sidebar-navigation.demo.tsx, header-navigation.demo.tsx y featured-cards.demo.tsx del repo MIT, commit bff7606f),
 * con datos de ejemplo inventados en español. Cada barra se muestra dentro de una página para ver el caso de uso completo.
 */
import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Bell01, SearchLg, Settings01, Zap } from '@untitledui/icons'
import { SidebarNavigationSimple } from './sidebar-simple'
import { SidebarNavigationSectionDividers } from './sidebar-section-dividers'
import { SidebarNavigationSectionsSubheadings } from './sidebar-sections-subheadings'
import { SidebarNavigationDualTier } from './sidebar-dual-tier'
import { SidebarNavigationSlim } from './sidebar-slim'
import { HeaderNavigationBase } from './header-navigation'
import { FeaturedCardProgressBar, FeaturedCardProgressCircle } from './featured-cards'
import { NavButton } from './nav-button'
import { Button } from './button'
import { DropdownAvatar } from './dropdown-avatar'
import { DropdownAccountCardSM } from './dropdown-account-card-sm'
import { ConRutaActiva, MarcoApp, PaginaEjemplo } from './ayudas-stories'
import {
  footerItemsDualTier,
  footerItemsSimple,
  navItemsDualTier,
  navItemsSimple,
  navItemsWithDividers,
  navItemsWithSectionsSubheadings,
} from './ejemplos-navegacion'

const meta = preview.meta({
  title: 'Referencias (Untitled)/Navegación de aplicación',
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'desktop', isRotated: false } },
})

const tarjeta = (cls: string, circulo = false) => {
  const Tarjeta = circulo ? FeaturedCardProgressCircle : FeaturedCardProgressBar
  return (
    <Tarjeta
      title="Espacio usado"
      description="Tu equipo usó el 80 % del espacio disponible. ¿Necesitan más?"
      confirmLabel="Ampliar plan"
      progress={80}
      className={cls}
      onDismiss={() => {}}
      onConfirm={() => {}}
    />
  )
}

const Pagina = ({ children, alto = 720 }: { children: React.ReactNode; alto?: number }) => (
  <MarcoApp alto={alto}>
    <div className="flex h-full flex-col lg:flex-row">
      {children}
      <PaginaEjemplo />
    </div>
  </MarcoApp>
)

export const BarraLateralSimple = meta.story({
  render: () => (
    <Pagina>
      <ConRutaActiva inicial="/tablero/avisos">
        {(url) => <SidebarNavigationSimple activeUrl={url} items={navItemsSimple} footerItems={footerItemsSimple} featureCard={tarjeta('hidden md:flex')} />}
      </ConRutaActiva>
    </Pagina>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click((await c.findAllByRole('link', { name: /^Reportes$/ }))[0])
    await expect(c.getAllByRole('link', { name: /^Reportes$/ }).some((a) => a.getAttribute('aria-current') === 'page')).toBe(true)
  },
})
export const BarraLateralSimpleTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <Pagina>
      <SidebarNavigationSimple activeUrl="/tablero/avisos" items={navItemsSimple} footerItems={footerItemsSimple} featureCard={tarjeta('hidden md:flex')} />
    </Pagina>
  ),
})
export const BarraLateralDosNiveles = meta.story({
  render: () => (
    <Pagina>
      <SidebarNavigationDualTier activeUrl="/tablero/avisos" items={navItemsDualTier} footerItems={footerItemsDualTier} featureCard={tarjeta('hidden lg:flex', true)} />
    </Pagina>
  ),
})
export const BarraLateralDelgada = meta.story({
  render: () => (
    <Pagina>
      <SidebarNavigationSlim activeUrl="/tablero/resumen" items={navItemsDualTier} footerItems={footerItemsDualTier} />
    </Pagina>
  ),
})
export const BarraLateralConDivisores = meta.story({
  render: () => (
    <Pagina>
      <SidebarNavigationSectionDividers activeUrl="/" items={navItemsWithDividers} />
    </Pagina>
  ),
})
export const BarraLateralConSubtitulos = meta.story({
  render: () => (
    <Pagina>
      <SidebarNavigationSectionsSubheadings activeUrl="/" items={navItemsWithSectionsSubheadings} />
    </Pagina>
  ),
})

const subItems = [
  { label: 'Resumen', href: '/tablero/resumen' },
  { label: 'Avisos', href: '/tablero/avisos' },
  { label: 'Analítica', href: '/tablero/analitica' },
  { label: 'Reportes guardados', href: '/tablero/reportes-guardados' },
]
const items = [
  { label: 'Inicio', href: '/' },
  { label: 'Tablero', href: '/tablero', items: subItems },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Tareas', href: '/tareas' },
  { label: 'Reportes', href: '/reportes' },
  { label: 'Personas', href: '/personas' },
]
const itemsSimples = items.map(({ label, href }) => ({ label, href }))
const Aviso = () => (
  <div className="relative">
    <NavButton icon={Bell01} label="Notificaciones" href="/notificaciones" tooltipPlacement="bottom" />
    <div aria-hidden="true" className="absolute -top-0.25 -right-0.25 flex size-3.5 items-center justify-center rounded-full bg-fg-error-primary text-[10px] font-bold text-white">2</div>
  </div>
)
const PaginaConEncabezado = ({ children }: { children: React.ReactNode }) => (
  <MarcoApp alto={480}>
    <div className="flex h-full flex-col">
      {children}
      <PaginaEjemplo />
    </div>
  </MarcoApp>
)

export const EncabezadoSimple = meta.story({
  render: () => (
    <PaginaConEncabezado>
      <HeaderNavigationBase activeUrl="/tablero" items={itemsSimples} />
    </PaginaConEncabezado>
  ),
})
export const EncabezadoDosNiveles = meta.story({
  render: () => (
    <PaginaConEncabezado>
      <HeaderNavigationBase
        activeUrl="/tablero/resumen"
        items={items}
        actions={
          <>
            <Button iconLeading={Zap} color="secondary" size="sm">Mejorar plan</Button>
            <div className="flex gap-0.5">
              <NavButton icon={Settings01} label="Configuración" href="/configuracion" tooltipPlacement="bottom" />
              <Aviso />
            </div>
            <DropdownAvatar />
          </>
        }
      />
    </PaginaConEncabezado>
  ),
})
/* a11y en 'todo': misma causa que Librería/Barra superior/ConPestanas (role="tab" con aria-controls a un panel inexistente). */
export const EncabezadoConPestanas = meta.story({
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <PaginaConEncabezado>
      <HeaderNavigationBase
        activeUrl="/tablero/resumen"
        items={items}
        secondaryType="tabs"
        actions={
          <>
            <div className="flex gap-0.5">
              <NavButton icon={SearchLg} label="Buscar" href="/buscar" tooltipPlacement="bottom" />
              <Aviso />
            </div>
            <DropdownAccountCardSM />
          </>
        }
      />
    </PaginaConEncabezado>
  ),
})
export const EncabezadoCentrado = meta.story({
  render: () => (
    <PaginaConEncabezado>
      <HeaderNavigationBase
        activeUrl="/tablero/resumen"
        items={items}
        subItems={subItems}
        centered
        actions={
          <div className="flex items-center gap-3">
            <Button color="secondary" size="sm">Iniciar sesión</Button>
            <Button size="sm">Crear cuenta</Button>
          </div>
        }
      />
    </PaginaConEncabezado>
  ),
})
export const EncabezadoTemaOscuro = meta.story({ globals: { tema: 'oscuro' }, render: EncabezadoDosNiveles.input.render })

export const TarjetasDestacadas = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex flex-wrap items-start gap-8 p-4">
      <div className="w-62">{tarjeta('')}</div>
      <div className="w-62">{tarjeta('', true)}</div>
    </div>
  ),
})
