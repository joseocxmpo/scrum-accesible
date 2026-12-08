/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/sidebar-navigation/sidebar-simple.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import type { ReactNode } from "react";
import { SearchLg } from "@untitledui/icons";
import { Input } from "@/components/ui/untitled/input";
import { LogoSitio } from "@/components/ui/untitled/logo-sitio";
import { cx } from "@/lib/cx";
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { NavItemBase } from "@/components/ui/untitled/nav-item";
import { NavList } from "@/components/ui/untitled/nav-list";
import type { NavItemType } from "@/components/ui/untitled/nav-config";

interface SidebarNavigationProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: NavItemType[];
    /** List of footer items to display. */
    footerItems?: NavItemType[];
    /** Feature card to display. */
    featureCard?: ReactNode;
    /** Whether to show the account card. */
    showAccountCard?: boolean;
    /** Whether to hide the right side border. */
    hideBorder?: boolean;
    /** Additional CSS classes to apply to the sidebar. */
    className?: string;
    /** Whether to round the account card avatar. */
    avatarRounded?: boolean;
    /** Cuentas de la tarjeta de cuenta. Sin cuentas no se dibuja. */
    accountItems?: NavAccountType[];
    /** `id` de la cuenta actual. */
    selectedAccountId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelectAccount?: (id: string) => void;
    /** Acciones opcionales del menú de la cuenta. */
    accountActions?: NavAccountAction[];
}

export const SidebarNavigationSimple = ({
    activeUrl,
    items,
    footerItems = [],
    featureCard,
    showAccountCard = true,
    hideBorder = false,
    className,
    accountItems,
    selectedAccountId,
    onSelectAccount,
    accountActions,
}: SidebarNavigationProps) => {
    const MAIN_SIDEBAR_WIDTH = 280;

    const content = (
        <aside
            style={
                {
                    "--width": `${MAIN_SIDEBAR_WIDTH}px`,
                } as React.CSSProperties
            }
            className={cx(
                "flex h-full w-full max-w-full flex-col justify-between overflow-auto bg-(color:--color-bg-primary) pt-4 lg:w-(--width) lg:pt-5",
                !hideBorder && "border-secondary md:border-r",
                className,
            )}
        >
            <div className="flex flex-col gap-5 px-4 lg:px-5">
                <LogoSitio className="h-6" />

                {/* Mobile search input */}
                <Input size="md" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} className="md:hidden" />

                {/* Desktop search input */}
                <Input shortcut size="sm" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} className="max-md:hidden" />
            </div>

            <NavList activeUrl={activeUrl} items={items} />

            <div className="mt-auto flex flex-col gap-3 px-4 py-4 lg:py-5">
                {footerItems.length > 0 && (
                    <ul className="flex flex-col">
                        {footerItems.map((item) => (
                            <li key={item.label} className="py-px">
                                <NavItemBase badge={item.badge} icon={item.icon} href={item.href} type="link" current={item.href === activeUrl}>
                                    {item.label}
                                </NavItemBase>
                            </li>
                        ))}
                    </ul>
                )}

                {featureCard}

                {showAccountCard && <NavAccountCard items={accountItems} selectedId={selectedAccountId} onSelect={onSelectAccount} acciones={accountActions} />}
            </div>
        </aside>
    );

    return (
        <>
            {/* Mobile header navigation */}
            <MobileNavigationHeader>{content}</MobileNavigationHeader>

            {/* Desktop sidebar navigation */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex">{content}</div>

            {/* Placeholder to take up physical space because the real sidebar has `fixed` position. */}
            <div
                style={{
                    paddingLeft: MAIN_SIDEBAR_WIDTH,
                }}
                className="invisible hidden lg:sticky lg:top-0 lg:bottom-0 lg:left-0 lg:block"
            />
        </>
    );
};
