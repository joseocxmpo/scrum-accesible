/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/sidebar-navigation-base.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
export { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
export { NavAccountCard } from "@/components/ui/untitled/nav-account-card";
export { NavButton } from "@/components/ui/untitled/nav-button";
export { NavItemBase } from "@/components/ui/untitled/nav-item";
export type { NavItemBaseProps, NavItemCollapsibleProps, NavItemLinkProps } from "@/components/ui/untitled/nav-item";
export { NavList } from "@/components/ui/untitled/nav-list";
