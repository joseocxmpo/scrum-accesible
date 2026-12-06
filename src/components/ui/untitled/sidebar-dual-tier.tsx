/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/sidebar-navigation/sidebar-dual-tier.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Cambio de API (propio): `accountItems`, `selectedAccountId`, `onSelectAccount` y `accountActions` configuran la tarjeta de cuenta; `segundoNivelFijo` deja el segundo nivel visible sin puntero.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { SearchLg } from "@untitledui/icons";
import { AnimatePresence, motion } from "motion/react";
import { Input } from "@/components/ui/untitled/input";
import { LogoSitio } from "@/components/ui/untitled/logo-sitio";
import { cx } from "@/lib/cx";
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { NavItemBase } from "@/components/ui/untitled/nav-item";
import { NavList } from "@/components/ui/untitled/nav-list";
import type { NavItemType } from "@/components/ui/untitled/nav-config";

interface SidebarNavigationDualTierProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** Feature card to display. */
    featureCard?: ReactNode;
    /** List of items to display. */
    items: NavItemType[];
    /** List of footer items to display. */
    footerItems?: NavItemType[];
    /** Whether to hide the right side border. */
    hideBorder?: boolean;
    /** The selected account ID of the nav account card. */
    selectedAccountId?: string;
    /** The items of the nav account card. */
    accountItems?: NavAccountType[];
    /** Se llama con el `id` de la cuenta elegida. */
    onSelectAccount?: (id: string) => void;
    /** Acciones opcionales del menú de la cuenta. */
    accountActions?: NavAccountAction[];
    /**
     * Deja el segundo nivel siempre visible (sin depender del puntero) para la sección activa.
     * Así es alcanzable con teclado y en pantallas táctiles.
     */
    segundoNivelFijo?: boolean;
}

export const SidebarNavigationDualTier = ({
    activeUrl,
    hideBorder,
    items,
    footerItems = [],
    featureCard,
    selectedAccountId,
    accountItems,
    onSelectAccount,
    accountActions,
    segundoNivelFijo = false,
}: SidebarNavigationDualTierProps) => {
    const activeItem = [...items, ...footerItems].find((item) => item.href === activeUrl || item.items?.some((subItem) => subItem.href === activeUrl));
    const [currentItem, setCurrentItem] = useState(activeItem ?? items[1] ?? items[0]);
    const [isHovering, setIsHovering] = useState(false);

    const isSecondarySidebarVisible = (segundoNivelFijo || isHovering) && Boolean(currentItem?.items?.length);

    const MAIN_SIDEBAR_WIDTH = 280;
    const SECONDARY_SIDEBAR_WIDTH = 256;

    const mainSidebar = (
        <aside className="group flex h-full max-h-full max-w-full overflow-y-auto bg-(color:--color-bg-primary)">
            <div
                style={
                    {
                        "--width": `${MAIN_SIDEBAR_WIDTH}px`,
                    } as React.CSSProperties
                }
                className={cx(
                    "relative flex w-full flex-col border-r border-secondary pt-4 transition duration-300 lg:w-(--width) lg:pt-5",
                    hideBorder && !isSecondarySidebarVisible && "border-transparent",
                )}
            >
                <div className="flex flex-col gap-5 px-4 lg:px-5">
                    <LogoSitio className="h-6" />

                    {/* Mobile search input */}
                    <Input size="md" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} className="md:hidden" />

                    {/* Desktop search input */}
                    <Input shortcut size="sm" aria-label="Buscar" placeholder="Buscar" icon={SearchLg} className="max-md:hidden" />
                </div>

                <NavList activeUrl={activeUrl} items={items} className="lg:hidden" />

                <ul className="mt-5 hidden flex-col px-4 lg:flex">
                    {items.map((item) => (
                        <li key={item.label + item.href} className="py-px">
                            <NavItemBase
                                current={currentItem?.href === item.href}
                                href={item.href}
                                badge={item.badge}
                                icon={item.icon}
                                type="link"
                                onClick={() => setCurrentItem(item)}
                            >
                                {item.label}
                            </NavItemBase>
                        </li>
                    ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3 px-2 py-4 lg:px-4 lg:py-6">
                    {footerItems.length > 0 && (
                        <ul className="flex flex-col">
                            {footerItems.map((item) => (
                                <li key={item.label + item.href} className="py-px">
                                    <NavItemBase
                                        current={currentItem?.href === item.href}
                                        href={item.href}
                                        badge={item.badge}
                                        icon={item.icon}
                                        type="link"
                                        onClick={() => setCurrentItem(item)}
                                    >
                                        {item.label}
                                    </NavItemBase>
                                </li>
                            ))}
                        </ul>
                    )}

                    {featureCard}

                    <NavAccountCard selectedId={selectedAccountId} items={accountItems} onSelect={onSelectAccount} acciones={accountActions} />
                </div>
            </div>
        </aside>
    );

    const secondarySidebar = (
        <AnimatePresence initial={false}>
            {isSecondarySidebarVisible && currentItem?.items && (
                <motion.div
                    initial={{ width: 0, borderColor: "var(--color-border-secondary)" }}
                    animate={{ width: SECONDARY_SIDEBAR_WIDTH, borderColor: "var(--color-border-secondary)" }}
                    exit={{ width: 0, borderColor: "rgba(0,0,0,0)", transition: { borderColor: { type: "tween", delay: 0.05 } } }}
                    transition={{ type: "spring", damping: 26, stiffness: 220, bounce: 0 }}
                    className={cx("relative h-full overflow-x-hidden overflow-y-auto bg-(color:--color-bg-primary)", !hideBorder && "box-content border-r-[1.5px]")}
                >
                    <ul style={{ width: SECONDARY_SIDEBAR_WIDTH }} className="flex h-full flex-col p-4 pt-5">
                        {currentItem.items.map((item) => (
                            <li key={item.label + item.href} className="py-px">
                                <NavItemBase current={activeUrl === item.href} href={item.href} icon={item.icon} badge={item.badge} type="link">
                                    {item.label}
                                </NavItemBase>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <>
            {/* Mobile header navigation */}
            <MobileNavigationHeader>{mainSidebar}</MobileNavigationHeader>

            {/* Desktop sidebar navigation */}
            <div
                className="z-50 hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex"
                onPointerEnter={() => setIsHovering(true)}
                onPointerLeave={() => setIsHovering(false)}
            >
                {mainSidebar}
                {secondarySidebar}
            </div>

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
