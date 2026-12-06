import preview from '../../../../.storybook/preview'
import { expect, userEvent, within } from 'storybook/test'
import { Bell01, SearchLg, Settings01, Zap } from '@untitledui/icons'
import { HeaderNavigationBase } from './header-navigation'
import { NavButton } from './nav-button'
import { Button } from './button'
import { DropdownAvatar } from './dropdown-avatar'
import { DropdownAccountCardSM } from './dropdown-account-card-sm'
import { MarcoApp } from './ayudas-stories'
import { accionesEjemplo, cuentasEjemplo } from './ejemplos-navegacion'

const subItems = [
  { label: 'Resumen', href: '/tablero/resumen' },
  { label: 'Avisos', href: '/tablero/avisos' },
  { label: 'Analítica', href: '/tablero/analitica' },
  { label: 'Reportes guardados', href: '/tablero/reportes-guardados' },
  { label: 'Reportes programados', href: '/tablero/reportes-programados' },
  { label: 'Reportes de personas', href: '/tablero/reportes-personas' },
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
    <div
      aria-hidden="true"
      className="absolute -top-0.25 -right-0.25 flex size-3.5 items-center justify-center rounded-full bg-fg-error-primary text-[10px] font-bold text-white"
    >
      2
    </div>
  </div>
)

const meta = preview.meta({
  title: 'Librería (Untitled)/Barra superior',
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'desktop', isRotated: false } },
})

export const Simple = meta.story({
  render: () => (
    <MarcoApp alto={240}>
      <HeaderNavigationBase activeUrl="/tablero" items={itemsSimples} accountItems={cuentasEjemplo} accountActions={accionesEjemplo()} />
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getAllByRole('link', { name: 'Tablero' })[0]).toHaveAttribute('aria-current', 'page')
    await expect(c.getAllByRole('link', { name: 'Tareas' })[0]).not.toHaveAttribute('aria-current')
    // Teclado: el foco llega a los enlaces en orden.
    await userEvent.tab()
    await expect(c.getByRole('link', { name: 'Scrum Accesible, ir al inicio' })).toHaveFocus()
  },
})

export const DosNiveles = meta.story({
  render: () => (
    <MarcoApp alto={240}>
      <HeaderNavigationBase
        activeUrl="/tablero/resumen"
        items={items}
        actions={
          <>
            <Button iconLeading={Zap} color="secondary" size="sm">
              Mejorar plan
            </Button>
            <div className="flex gap-0.5">
              <NavButton icon={Settings01} label="Configuración" href="/configuracion" tooltipPlacement="bottom" />
              <Aviso />
            </div>
            <DropdownAvatar />
          </>
        }
      />
    </MarcoApp>
  ),
})

/*
 * a11y en 'todo': la variante con pestañas usa role="tab" con aria-controls hacia un panel que no existe
 * (aria-valid-attr-value), porque Untitled las usa como navegación y no como pestañas con paneles.
 * Arreglarlo exige rehacer la variante (usar enlaces, no tabs). Reportado al jefe.
 */
export const ConPestanas = meta.story({
  parameters: { a11y: { test: 'todo' } },
  render: () => (
    <MarcoApp alto={240}>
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
    </MarcoApp>
  ),
})

export const Centrada = meta.story({
  render: () => (
    <MarcoApp alto={240}>
      <HeaderNavigationBase
        activeUrl="/tablero/resumen"
        items={items}
        subItems={subItems}
        centered
        actions={
          <div className="flex items-center gap-3">
            <Button color="secondary" size="sm">
              Iniciar sesión
            </Button>
            <Button size="sm">Crear cuenta</Button>
          </div>
        }
      />
    </MarcoApp>
  ),
})

export const TemaOscuro = meta.story({
  globals: { tema: 'oscuro' },
  render: () => (
    <MarcoApp alto={240}>
      <HeaderNavigationBase
        activeUrl="/tablero/resumen"
        items={items}
        actions={
          <>
            <div className="flex gap-0.5">
              <NavButton icon={Settings01} label="Configuración" href="/configuracion" tooltipPlacement="bottom" />
              <Aviso />
            </div>
            <DropdownAvatar />
          </>
        }
      />
    </MarcoApp>
  ),
})

/** Menos de 1024 px: la barra se convierte en encabezado móvil con menú. */
export const Movil320 = meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => (
    <MarcoApp alto={240}>
      <HeaderNavigationBase activeUrl="/tablero" items={itemsSimples} accountItems={cuentasEjemplo} accountActions={accionesEjemplo()} />
    </MarcoApp>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.click(c.getByRole('button', { name: 'Abrir el menú de navegación' }))
    await expect(await within(document.body).findByRole('button', { name: 'Cerrar el menú de navegación' })).toBeInTheDocument()
  },
})
