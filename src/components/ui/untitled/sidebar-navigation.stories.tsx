import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { SidebarNavigationSimple } from './sidebar-simple'
import { SidebarNavigationSectionDividers } from './sidebar-section-dividers'
import { SidebarNavigationSectionsSubheadings } from './sidebar-sections-subheadings'
import { SidebarNavigationDualTier } from './sidebar-dual-tier'
import { SidebarNavigationSlim } from './sidebar-slim'
import { FeaturedCardProgressBar, FeaturedCardProgressCircle } from './featured-cards'
import { ConRutaActiva, MarcoApp } from './ayudas-stories'
import {
  footerItemsDualTier,
  footerItemsSimple,
  navItemsDualTier,
  navItemsSimple,
  navItemsWithDividers,
  navItemsWithSectionsSubheadings,
} from './ejemplos-navegacion'

const meta = preview.meta({
  title: 'Librería (Untitled)/Barra lateral',
  parameters: { layout: 'fullscreen' },
  // Las barras cambian de diseño en lg (1024 px): se muestran en escritorio.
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

export const Simple = meta.story({
  render: () => (
    <MarcoApp>
      <ConRutaActiva inicial="/tablero/resumen">
        {(url) => <SidebarNavigationSimple activeUrl={url} items={navItemsSimple} footerItems={footerItemsSimple} featureCard={tarjeta('hidden md:flex')} />}
      </ConRutaActiva>
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const enlace = (await c.findAllByRole('link', { name: /^Tareas/ }))[0]
    await userEvent.click(enlace)
    await expect(c.getAllByRole('link', { name: /Tareas/ }).some((a) => a.getAttribute('aria-current') === 'page')).toBe(true)
  },
})

export const SimpleSinTarjetaDeCuenta = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSimple activeUrl="/tareas" items={navItemsSimple} showAccountCard={false} />
    </MarcoApp>
  ),
})

export const SimpleTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp>
      <SidebarNavigationSimple activeUrl="/tablero/avisos" items={navItemsSimple} footerItems={footerItemsSimple} featureCard={tarjeta('hidden md:flex')} />
    </MarcoApp>
  ),
})

export const ConDivisores = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionDividers activeUrl="/" items={navItemsWithDividers} />
    </MarcoApp>
  ),
})

export const ConDivisoresTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionDividers activeUrl="/tablero" items={navItemsWithDividers} />
    </MarcoApp>
  ),
})

export const ConSubtitulosDeSeccion = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionsSubheadings activeUrl="/" items={navItemsWithSectionsSubheadings} />
    </MarcoApp>
  ),
})

export const ConSubtitulosTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionsSubheadings activeUrl="/proyectos" items={navItemsWithSectionsSubheadings} />
    </MarcoApp>
  ),
})

export const DosNiveles = meta.story({
  render: () => (
    <MarcoApp alto={720}>
      <ConRutaActiva inicial="/tablero/avisos">
        {(url) => <SidebarNavigationDualTier activeUrl={url} items={navItemsDualTier} footerItems={footerItemsDualTier} featureCard={tarjeta('hidden lg:flex', true)} />}
      </ConRutaActiva>
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    // El segundo nivel aparece al pasar el puntero por la barra.
    await userEvent.hover(c.getAllByRole('link', { name: 'Tablero' })[0])
    const enlace = (await c.findAllByRole('link', { name: /Analítica/ }))[0]
    await userEvent.click(enlace)
    await expect(c.getAllByRole('link', { name: /Analítica/ }).some((a) => a.getAttribute('aria-current') === 'page')).toBe(true)
  },
})

export const DosNivelesTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp alto={720}>
      <SidebarNavigationDualTier activeUrl="/tablero/analitica" items={navItemsDualTier} footerItems={footerItemsDualTier} featureCard={tarjeta('hidden lg:flex', true)} />
    </MarcoApp>
  ),
})

export const Delgada = meta.story({
  render: () => (
    <MarcoApp alto={720}>
      <ConRutaActiva inicial="/tablero/resumen">
        {(url) => <SidebarNavigationSlim activeUrl={url} items={navItemsDualTier} footerItems={footerItemsDualTier} />}
      </ConRutaActiva>
    </MarcoApp>
  ),
})

export const DelgadaTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp alto={720}>
      <SidebarNavigationSlim activeUrl="/tablero/resumen" items={navItemsDualTier} footerItems={footerItemsDualTier} />
    </MarcoApp>
  ),
})
