/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/sidebar-navigation/sidebar-section-dividers.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { SearchLg } from "@untitledui/icons";
import { Input } from "@/components/ui/untitled/input";
import { LogoSitio } from "@/components/ui/untitled/logo-sitio";
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { NavList } from "@/components/ui/untitled/nav-list";
import type { NavItemDividerType, NavItemType } from "@/components/ui/untitled/nav-config";

interface SidebarNavigationSectionDividersProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: (NavItemType | NavItemDividerType)[];
    /** Cuentas de la tarjeta de cuenta. Sin cuentas no se dibuja. */
    accountItems?: NavAccountType[];
    /** `id` de la cuenta actual. */
    selectedAccountId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelectAccount?: (id: string) => void;
    /** Acciones opcionales del menú de la cuenta. */
    accountActions?: NavAccountAction[];
}

export const SidebarNavigationSectionDividers = ({ activeUrl, items, accountItems, selectedAccountId, onSelectAccount, accountActions }: SidebarNavigationSectionDividersProps) => {
    const MAIN_SIDEBAR_WIDTH = 276;

    const content = (
        <aside
            style={
                {
                    "--width": `${MAIN_SIDEBAR_WIDTH}px`,
                } as React.CSSProperties
            }
            className="flex h-full w-full max-w-full flex-col justify-between overflow-auto bg-(color:--color-bg-primary) pt-4 shadow-xs ring-secondary ring-inset lg:w-(--width) lg:rounded-xl lg:pt-5 lg:ring-1"
        >
            <div className="flex flex-col gap-5 px-4 lg:px-5">
                <LogoSitio className="h-6" />

                {/* Mobile search input */}
                <Input size="md" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} className="md:hidden" />

                {/* Desktop search input */}
                <Input shortcut size="sm" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} className="max-md:hidden" />
            </div>

            <NavList activeUrl={activeUrl} items={items} />

            <div className="mt-auto flex flex-col gap-5 px-2 py-4 lg:gap-6 lg:px-4 lg:py-4">
                <NavAccountCard items={accountItems} selectedId={selectedAccountId} onSelect={onSelectAccount} acciones={accountActions} />
            </div>
        </aside>
    );

    return (
        <>
            {/* Mobile header navigation */}
            <MobileNavigationHeader>{content}</MobileNavigationHeader>

            {/* Desktop sidebar navigation */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:py-1 lg:pl-1">{content}</div>

            {/* Placeholder to take up physical space because the real sidebar has `fixed` position. */}
            <div
                style={{
                    paddingLeft: MAIN_SIDEBAR_WIDTH + 4, // Add 4px to account for the padding in the sidebar wrapper
                }}
                className="invisible hidden lg:sticky lg:top-0 lg:bottom-0 lg:left-0 lg:block"
            />
        </>
    );
};
