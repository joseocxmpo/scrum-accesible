/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/header-navigation.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Cambio de accesibilidad: los dos <nav> llevan aria-label distinto (axe: landmark-unique) y el enlace del logotipo incluye el texto visible en su nombre (label-content-name-mismatch).
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { type FC, type ReactNode } from "react";
import { Bell01, LifeBuoy01, SearchLg, Settings01 } from "@untitledui/icons";
import { TabList, Tabs } from "@/components/ui/untitled/tabs";
import { BadgeWithDot } from "@/components/ui/untitled/badge";
import { DropdownAccountButton } from "@/components/ui/untitled/dropdown-account-button";
import { Input } from "@/components/ui/untitled/input";
import { LogoSitio } from "@/components/ui/untitled/logo-sitio";
import { cx } from "@/lib/cx";
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { NavButton } from "@/components/ui/untitled/nav-button";
import { NavItemBase } from "@/components/ui/untitled/nav-item";
import { NavList } from "@/components/ui/untitled/nav-list";

type NavItem = {
    /** Label text for the nav item. */
    label: string;
    /** URL to navigate to when the nav item is clicked. */
    href: string;
    /** Override the auto-detected active state. When omitted, derived from `activeUrl`. */
    current?: boolean;
    /** Icon component to display. */
    icon?: FC<{ className?: string }>;
    /** Badge to display. */
    badge?: ReactNode;
    /** List of sub-items to display. */
    items?: NavItem[];
};

/** Returns true if `href` matches `activeUrl` (exact or prefix for nested routes). */
const isItemActive = (href: string, activeUrl?: string) => {
    if (!activeUrl || !href) return false;
    if (href === activeUrl) return true;
    if (href !== "/" && activeUrl.startsWith(href + "/")) return true;
    return false;
};

interface HeaderNavigationBaseProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: NavItem[];
    /** List of sub-items to display. */
    subItems?: NavItem[];
    /** Whether to hide the bottom border. */
    hideBorder?: boolean;

    /**
     * Replaces the entire right-side actions (icon buttons + account dropdown).
     * When provided, the default actions are ignored.
     */
    actions?: ReactNode;

    /**
     * Centers the primary nav items between the logo and actions.
     * @default false
     */
    centered?: boolean;

    /**
     * Controls how the secondary header renders sub-items.
     * - "buttons" — NavButton pills (default)
     * - "tabs" — Underline tabs
     * @default "buttons"
     */
    secondaryType?: "buttons" | "tabs";
    /** Cuentas de la tarjeta de cuenta. Sin cuentas no se dibuja. */
    accountItems?: NavAccountType[];
    /** `id` de la cuenta actual. */
    selectedAccountId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelectAccount?: (id: string) => void;
    /** Acciones opcionales del menú de la cuenta. */
    accountActions?: NavAccountAction[];
}

const DefaultActions = ({ activeUrl, accountItems, selectedAccountId, onSelectAccount, accountActions }: Pick<HeaderNavigationBaseProps, "activeUrl" | "accountItems" | "selectedAccountId" | "onSelectAccount" | "accountActions">) => {
    return (
        <>
            <div className="flex gap-0.5">
                <NavButton current={activeUrl === "/search"} icon={SearchLg} label="Buscar" href="/search" tooltipPlacement="bottom" />
                <NavButton current={activeUrl === "/settings-01"} icon={Settings01} label="Configuración" href="/settings-01" tooltipPlacement="bottom" />
                <div className="relative">
                    <NavButton
                        current={activeUrl === "/notifications-01"}
                        icon={Bell01}
                        label="Notificaciones"
                        href="/notifications-01"
                        tooltipPlacement="bottom"
                    />

                    <div className="absolute -top-0.25 -right-0.25 flex size-3.5 items-center justify-center rounded-full bg-fg-error-primary text-[10px] font-bold text-white">
                        2
                    </div>
                </div>
            </div>

            {accountItems && accountItems.length > 0 && (
                <DropdownAccountButton items={accountItems} selectedId={selectedAccountId} onSelect={onSelectAccount} acciones={accountActions} />
            )}
        </>
    );
};

export const HeaderNavigationBase = ({
    activeUrl,
    items,
    subItems,
    hideBorder = false,
    actions,
    centered = false,
    secondaryType = "buttons",
    accountItems,
    selectedAccountId,
    onSelectAccount,
    accountActions,
}: HeaderNavigationBaseProps) => {
    const isActive = (item: NavItem) => item.current ?? isItemActive(item.href, activeUrl);

    const activeParent = items.find((item) => isActive(item) || item.items?.some((sub) => isItemActive(sub.href, activeUrl)));
    const activeSubNavItems = subItems || activeParent?.items;

    const showSecondaryNav = activeSubNavItems && activeSubNavItems.length > 0;

    const hasCustomActions = actions !== undefined;

    const tabItems = showSecondaryNav
        ? activeSubNavItems.map((item) => ({
              id: item.label,
              children: item.label,
          }))
        : [];

    const activeTabKey = activeSubNavItems?.find((item) => isActive(item))?.label;

    return (
        <>
            <MobileNavigationHeader>
                <aside className="flex h-full max-w-full flex-col justify-between overflow-auto bg-(color:--color-bg-primary) pt-4">
                    <div className="flex flex-col gap-5 px-4">
                        <LogoSitio className="h-6" />

                        <Input size="md" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} />
                    </div>

                    <NavList items={items} />

                    <div className="mt-auto flex flex-col gap-3 p-4">
                        <div className="flex flex-col">
                            <NavItemBase type="link" href="#" icon={LifeBuoy01}>
                                Soporte
                            </NavItemBase>
                            <NavItemBase
                                type="link"
                                href="#"
                                icon={Settings01}
                                badge={
                                    <BadgeWithDot color="success" type="modern" size="sm">
                                        En línea
                                    </BadgeWithDot>
                                }
                            >
                                Configuración
                            </NavItemBase>
                            <NavItemBase type="link" href="#" icon={Settings01}>
                                Abrir en el navegador
                            </NavItemBase>
                        </div>

                        <NavAccountCard items={accountItems} selectedId={selectedAccountId} onSelect={onSelectAccount} acciones={accountActions} />
                    </div>
                </aside>
            </MobileNavigationHeader>

            <header className="max-lg:hidden">
                <section
                    className={cx("flex h-16 w-full items-center justify-center bg-(color:--color-bg-primary)", (!hideBorder || showSecondaryNav) && "border-b border-secondary")}
                >
                    <div className={cx("flex w-full max-w-container items-center pr-3 pl-4 md:px-8", centered && "gap-8")}>
                        <div className={cx("flex items-center", centered ? "flex-1" : "mr-4")}>
                            <a
                                aria-label="Scrum Accesible, ir al inicio"
                                href="/"
                                className="rounded-xs outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                <LogoSitio className="h-6" />
                            </a>
                        </div>

                        <nav aria-label="Navegación principal">
                            <ul className="flex items-center gap-0.5">
                                {items.map((item) => (
                                    <li key={item.label}>
                                        <NavButton current={isActive(item)} href={item.href}>
                                            {item.label}
                                        </NavButton>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className={cx("flex items-center gap-3", centered ? "flex-1 justify-end" : "ml-auto")}>
                            {hasCustomActions ? actions : <DefaultActions activeUrl={activeUrl} accountItems={accountItems} selectedAccountId={selectedAccountId} onSelectAccount={onSelectAccount} accountActions={accountActions} />}
                        </div>
                    </div>
                </section>

                {showSecondaryNav && (
                    <section className={cx("flex w-full items-center justify-center bg-(color:--color-bg-primary)", !hideBorder && "border-b border-secondary")}>
                        {secondaryType === "tabs" ? (
                            <div className="w-full max-w-container px-8 pt-3">
                                <Tabs selectedKey={activeTabKey}>
                                    <TabList size="sm" type="underline" items={tabItems} className="-mb-px before:hidden" />
                                </Tabs>
                            </div>
                        ) : (
                            <div className={cx("flex h-16 w-full max-w-container items-center gap-8 px-8", centered ? "justify-center" : "justify-between")}>
                                <nav aria-label="Navegación secundaria">
                                    <ul className={cx("flex items-center gap-0.5", centered && "justify-center")}>
                                        {activeSubNavItems.map((item) => (
                                            <li key={item.label}>
                                                <NavButton href={item.href} current={isActive(item)}>
                                                    {item.label}
                                                </NavButton>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>

                                {!centered && <Input shortcut aria-label="Buscar" placeholder="Buscar" icon={SearchLg} size="sm" className="max-w-70" />}
                            </div>
                        )}
                    </section>
                )}
            </header>
        </>
    );
};
