/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/sidebar-navigation/sidebar-sections-subheadings.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Cambio de API (propio): `accountItems`, `selectedAccountId`, `onSelectAccount` y `accountActions` configuran la tarjeta de cuenta (antes fija).
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { SearchLg } from "@untitledui/icons";
import { ButtonUtility } from "@/components/ui/untitled/button-utility";
import { LogoSitio } from "@/components/ui/untitled/logo-sitio";
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { NavItemBase } from "@/components/ui/untitled/nav-item";
import type { NavItemType } from "@/components/ui/untitled/nav-config";

interface SidebarNavigationSectionsSubheadingsProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: Array<{ label: string; items: NavItemType[] }>;
    /** Cuentas de la tarjeta de cuenta. Sin cuentas no se dibuja la tarjeta. */
    accountItems?: NavAccountType[];
    /** `id` de la cuenta actual. */
    selectedAccountId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelectAccount?: (id: string) => void;
    /** Acciones opcionales del menú de la cuenta. */
    accountActions?: NavAccountAction[];
}

export const SidebarNavigationSectionsSubheadings = ({ activeUrl = "/", items, accountItems, selectedAccountId, onSelectAccount, accountActions }: SidebarNavigationSectionsSubheadingsProps) => {
    const MAIN_SIDEBAR_WIDTH = 276;

    const content = (
        <aside
            style={
                {
                    "--width": `${MAIN_SIDEBAR_WIDTH}px`,
                } as React.CSSProperties
            }
            className="flex h-full w-full max-w-full flex-col justify-between overflow-auto bg-(color:--color-bg-primary) pt-4 shadow-xs ring-secondary ring-inset lg:w-(--width) lg:rounded-xl lg:ring-1"
        >
            <div className="flex items-center justify-between gap-5 px-4 lg:pl-5">
                <LogoSitio className="h-6" />
                <ButtonUtility size="xs" color="tertiary" tooltip="Buscar" icon={SearchLg} />
            </div>

            <ul className="mt-6 md:mt-5">
                {items.map((group) => (
                    <li key={group.label}>
                        <div className="px-5 pb-1">
                            <p className="text-xs font-bold text-quaternary uppercase">{group.label}</p>
                        </div>
                        <ul className="px-4 pb-5">
                            {group.items.map((item) => (
                                <li key={item.label} className="py-0.25">
                                    <NavItemBase icon={item.icon} href={item.href} badge={item.badge} type="link" current={item.href === activeUrl}>
                                        {item.label}
                                    </NavItemBase>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>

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
                    paddingLeft: MAIN_SIDEBAR_WIDTH + 4,
                }}
                className="invisible hidden lg:sticky lg:top-0 lg:bottom-0 lg:left-0 lg:block"
            />
        </>
    );
};
