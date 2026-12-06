import preview from '../../../../.storybook/preview'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { SidebarNavigationSimple } from './sidebar-simple'
import { SidebarNavigationSectionDividers } from './sidebar-section-dividers'
import { SidebarNavigationSectionsSubheadings } from './sidebar-sections-subheadings'
import { SidebarNavigationDualTier } from './sidebar-dual-tier'
import { SidebarNavigationSlim } from './sidebar-slim'
import { FeaturedCardProgressBar, FeaturedCardProgressCircle } from './featured-cards'
import { ConRutaActiva, MarcoApp } from './ayudas-stories'
import {
  accionesEjemplo,
  cuentasEjemplo,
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
        {(url) => <SidebarNavigationSimple accountItems={cuentasEjemplo} activeUrl={url} items={navItemsSimple} footerItems={footerItemsSimple} featureCard={tarjeta('hidden md:flex')} />}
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
      <SidebarNavigationSimple accountItems={cuentasEjemplo} activeUrl="/tareas" items={navItemsSimple} showAccountCard={false} />
    </MarcoApp>
  ),
})

export const SimpleTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp>
      <SidebarNavigationSimple accountItems={cuentasEjemplo} activeUrl="/tablero/avisos" items={navItemsSimple} footerItems={footerItemsSimple} featureCard={tarjeta('hidden md:flex')} />
    </MarcoApp>
  ),
})

export const ConDivisores = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionDividers accountItems={cuentasEjemplo} activeUrl="/" items={navItemsWithDividers} />
    </MarcoApp>
  ),
})

export const ConDivisoresTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionDividers accountItems={cuentasEjemplo} activeUrl="/tablero" items={navItemsWithDividers} />
    </MarcoApp>
  ),
})

export const ConSubtitulosDeSeccion = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionsSubheadings accountItems={cuentasEjemplo} activeUrl="/" items={navItemsWithSectionsSubheadings} />
    </MarcoApp>
  ),
})

export const ConSubtitulosTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionsSubheadings accountItems={cuentasEjemplo} activeUrl="/proyectos" items={navItemsWithSectionsSubheadings} />
    </MarcoApp>
  ),
})

export const DosNiveles = meta.story({
  render: () => (
    <MarcoApp alto={720}>
      <ConRutaActiva inicial="/tablero/avisos">
        {(url) => <SidebarNavigationDualTier accountItems={cuentasEjemplo} activeUrl={url} items={navItemsDualTier} footerItems={footerItemsDualTier} featureCard={tarjeta('hidden lg:flex', true)} />}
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
      <SidebarNavigationDualTier accountItems={cuentasEjemplo} activeUrl="/tablero/analitica" items={navItemsDualTier} footerItems={footerItemsDualTier} featureCard={tarjeta('hidden lg:flex', true)} />
    </MarcoApp>
  ),
})

export const Delgada = meta.story({
  render: () => (
    <MarcoApp alto={720}>
      <ConRutaActiva inicial="/tablero/resumen">
        {(url) => <SidebarNavigationSlim accountItems={cuentasEjemplo} activeUrl={url} items={navItemsDualTier} footerItems={footerItemsDualTier} />}
      </ConRutaActiva>
    </MarcoApp>
  ),
})

export const DelgadaTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp alto={720}>
      <SidebarNavigationSlim accountItems={cuentasEjemplo} activeUrl="/tablero/resumen" items={navItemsDualTier} footerItems={footerItemsDualTier} />
    </MarcoApp>
  ),
})

/** Menú de la cuenta configurable (barra con subtítulos): cuentas y acciones propias, elegir cuenta actualiza la tarjeta. Teclado: Enter abre, Escape cierra. */
export const ConSubtitulosMenuDeCuenta = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionsSubheadings
        activeUrl="/"
        items={navItemsWithSectionsSubheadings}
        accountItems={cuentasEjemplo}
        selectedAccountId={undefined}
        accountActions={accionesEjemplo()}
      />
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const botones = await c.findAllByRole('button', { name: 'Menú de la cuenta' })
    botones[0].focus()
    await userEvent.keyboard('{Enter}')
    const dialogo = await within(document.body).findByRole('dialog', { name: 'Menú de la cuenta' })
    await waitFor(() => expect(within(dialogo).getByText('Cambiar de cuenta')).toBeVisible())
    await userEvent.click(within(dialogo).getByRole('button', { name: /Mateo Vargas/ }))
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull())
    await expect((await c.findAllByText('Mateo Vargas')).length).toBeGreaterThan(0)
  },
})

export const ConSubtitulosSinCuentas = meta.story({
  render: () => (
    <MarcoApp>
      <SidebarNavigationSectionsSubheadings activeUrl="/" items={navItemsWithSectionsSubheadings} />
    </MarcoApp>
  ),
})

/** Segundo nivel fijo: visible sin puntero y con sus enlaces alcanzables con Tab. */
export const DosNivelesFijo = meta.story({
  render: () => (
    <MarcoApp alto={720}>
      <ConRutaActiva inicial="/tablero/avisos">
        {(url) => (
          <SidebarNavigationDualTier
            activeUrl={url}
            items={navItemsDualTier}
            footerItems={footerItemsDualTier}
            accountItems={cuentasEjemplo}
            segundoNivelFijo
          />
        )}
      </ConRutaActiva>
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const enlace = (await c.findAllByRole('link', { name: /Analítica/ }))[0]
    await expect(enlace).toBeVisible()
    enlace.focus()
    await expect(enlace).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(c.getAllByRole('link', { name: /Analítica/ }).some((a) => a.getAttribute('aria-current') === 'page')).toBe(true)
  },
})

export const DosNivelesFijoTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp alto={720}>
      <SidebarNavigationDualTier
        activeUrl="/tablero/analitica"
        items={navItemsDualTier}
        footerItems={footerItemsDualTier}
        accountItems={cuentasEjemplo}
        segundoNivelFijo
      />
    </MarcoApp>
  ),
})

/** Barra delgada: el avatar abre un menú de teclado (flechas, Enter, Escape) con cuentas y acciones. */
export const DelgadaMenuDeCuenta = meta.story({
  render: () => (
    <MarcoApp alto={720}>
      <SidebarNavigationSlim activeUrl="/tablero/resumen" items={navItemsDualTier} footerItems={footerItemsDualTier} accountItems={cuentasEjemplo} accountActions={accionesEjemplo()} />
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const boton = (await c.findAllByRole('button', { name: /Menú de la cuenta de Ana Torres/ }))[0]
    boton.focus()
    await userEvent.keyboard('{Enter}')
    const menu = await within(document.body).findByRole('menu')
    await waitFor(() => expect(within(menu).getByRole('menuitemradio', { name: 'Ana Torres' })).toBeVisible())
    await userEvent.keyboard('{ArrowDown}')
    await expect(within(menu).getAllByRole('menuitemradio').concat(within(menu).getAllByRole('menuitem')).some((i) => i === document.activeElement)).toBe(true)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(within(document.body).queryByRole('menu')).toBeNull())
    await expect(boton).toHaveFocus()
  },
})

export const DelgadaMenuDeCuentaTemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp alto={720}>
      <SidebarNavigationSlim activeUrl="/tablero/resumen" items={navItemsDualTier} footerItems={footerItemsDualTier} accountItems={cuentasEjemplo} accountActions={accionesEjemplo()} />
    </MarcoApp>
  ),
})
