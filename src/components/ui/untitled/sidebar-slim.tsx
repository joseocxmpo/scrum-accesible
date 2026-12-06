/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/sidebar-navigation/sidebar-slim.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Cambio de accesibilidad: el botón del avatar lleva aria-label (axe: button-name).
 * Cambio de API (propio): `accountItems`, `selectedAccountId`, `onSelectAccount` y `accountActions` reemplazan la cuenta fija; el avatar usa DropdownAccountButton.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import type { FC } from "react";
import { useState } from "react";
import { DotsVertical, LifeBuoy01, Settings01 } from "@untitledui/icons";
import { AnimatePresence, motion } from "motion/react";
import { DropdownAccountButton } from "@/components/ui/untitled/dropdown-account-button";
import { ButtonUtility } from "@/components/ui/untitled/button-utility";
import { LogoSitio, LogoSitioMinimo } from "@/components/ui/untitled/logo-sitio";
import { cx } from "@/lib/cx";
import { MobileNavigationHeader } from "@/components/ui/untitled/mobile-header";
import { NavAccountCard, type NavAccountAction, type NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { NavButton } from "@/components/ui/untitled/nav-button";
import { NavItemBase } from "@/components/ui/untitled/nav-item";
import { NavList } from "@/components/ui/untitled/nav-list";
import type { NavItemType } from "@/components/ui/untitled/nav-config";

interface SidebarNavigationSlimProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: (NavItemType & { icon: FC<{ className?: string }> })[];
    /** List of footer items to display. */
    footerItems?: (NavItemType & { icon: FC<{ className?: string }> })[];
    /** Whether to hide the border. */
    hideBorder?: boolean;
    /** Whether to hide the right side border. */
    hideRightBorder?: boolean;
    /** Cuentas del menú de la cuenta (avatar de la barra delgada y tarjeta móvil). Sin cuentas no se dibuja. */
    accountItems?: NavAccountType[];
    /** `id` de la cuenta actual. */
    selectedAccountId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelectAccount?: (id: string) => void;
    /** Acciones opcionales del menú de la cuenta. */
    accountActions?: NavAccountAction[];
}

export const SidebarNavigationSlim = ({ activeUrl, items, footerItems = [], hideBorder, hideRightBorder, accountItems = [], selectedAccountId, onSelectAccount, accountActions }: SidebarNavigationSlimProps) => {
    const activeItem = [...items, ...footerItems].find((item) => item.href === activeUrl || item.items?.some((subItem) => subItem.href === activeUrl));
    const [currentItem, setCurrentItem] = useState(activeItem ?? items[1] ?? items[0]);
    const [isHovering, setIsHovering] = useState(false);
    const [cuentaInterna, setCuentaInterna] = useState<string | undefined>(undefined);
    const cuentaActual = accountItems.find((c) => c.id === (selectedAccountId ?? cuentaInterna)) ?? accountItems[0];
    const elegirCuenta = (id: string) => {
        setCuentaInterna(id);
        onSelectAccount?.(id);
    };

    const isSecondarySidebarVisible = isHovering && Boolean(currentItem?.items?.length);

    const MAIN_SIDEBAR_WIDTH = 68;
    const SECONDARY_SIDEBAR_WIDTH = 256;

    const mainSidebar = (
        <aside
            style={{
                width: MAIN_SIDEBAR_WIDTH,
            }}
            className={cx(
                "group flex h-full max-h-full max-w-full overflow-y-auto py-1 pl-1 transition duration-100 ease-linear",
                isSecondarySidebarVisible && "bg-(color:--color-bg-primary)",
            )}
        >
            <div
                className={cx(
                    "flex w-auto flex-col justify-between rounded-xl bg-(color:--color-bg-primary) pt-5 ring-1 ring-secondary transition duration-300 ring-inset",
                    hideBorder && !isSecondarySidebarVisible && "ring-transparent",
                )}
            >
                <div className="flex justify-center px-3">
                    <LogoSitioMinimo className="size-6" />
                </div>

                <ul className="mt-5 flex flex-col gap-0.5 px-3.5">
                    {items.map((item) => (
                        <li key={item.label}>
                            <NavButton
                                current={currentItem?.href === item.href}
                                href={item.href}
                                label={item.label || ""}
                                icon={item.icon}
                                onClick={() => setCurrentItem(item)}
                            />
                        </li>
                    ))}
                </ul>
                <div className="mt-auto flex flex-col items-center gap-3 px-3 py-4">
                    {footerItems.length > 0 && (
                        <ul className="flex flex-col gap-0.5">
                            {footerItems.map((item) => (
                                <li key={item.label}>
                                    <NavButton
                                        current={currentItem?.href === item.href}
                                        label={item.label || ""}
                                        href={item.href}
                                        icon={item.icon}
                                        onClick={() => setCurrentItem(item)}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}

                    {accountItems.length > 0 && (
                        <DropdownAccountButton
                            variante="avatar"
                            items={accountItems}
                            selectedId={cuentaActual?.id}
                            onSelect={elegirCuenta}
                            acciones={accountActions}
                        />
                    )}
                </div>
            </div>
        </aside>
    );

    const secondarySidebar = currentItem && (
        <AnimatePresence initial={false}>
            {isSecondarySidebarVisible && (
                <motion.div
                    initial={{ width: 0, borderColor: "var(--color-border-secondary)" }}
                    animate={{ width: SECONDARY_SIDEBAR_WIDTH, borderColor: "var(--color-border-secondary)" }}
                    exit={{ width: 0, borderColor: "rgba(0,0,0,0)", transition: { borderColor: { type: "tween", delay: 0.05 } } }}
                    transition={{ type: "spring", damping: 26, stiffness: 220, bounce: 0 }}
                    className={cx(
                        "relative h-full overflow-x-hidden overflow-y-auto bg-(color:--color-bg-primary)",
                        !(hideBorder || hideRightBorder) && "box-content border-r-[1.5px]",
                    )}
                >
                    <div style={{ width: SECONDARY_SIDEBAR_WIDTH }} className="flex h-full flex-col px-4 pt-6">
                        <h3 className="text-sm font-semibold text-brand-secondary">{currentItem.label}</h3>
                        <ul className="py-2">
                            {currentItem.items?.map((item) => (
                                <li key={item.label} className="py-px">
                                    <NavItemBase current={activeUrl === item.href} href={item.href} icon={item.icon} badge={item.badge} type="link">
                                        {item.label}
                                    </NavItemBase>
                                </li>
                            ))}
                        </ul>
                        <div className="sticky bottom-0 mt-auto flex justify-between bg-(color:--color-bg-primary) pb-5">
                            {cuentaActual && (
                                <div>
                                    <p className="text-sm font-semibold text-(color:--color-text-primary)">{cuentaActual.nombre}</p>
                                    <p className="text-sm text-tertiary">{cuentaActual.detalle}</p>
                                </div>
                            )}
                            <div className="absolute -top-1 right-0">
                                <ButtonUtility size="xs" color="tertiary" tooltip="Cerrar sesión" icon={DotsVertical} />
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <>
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

            {/* Mobile header navigation */}
            <MobileNavigationHeader>
                <aside className="group flex h-full max-h-full w-full max-w-full flex-col justify-between overflow-y-auto bg-(color:--color-bg-primary) pt-4">
                    <div className="px-4">
                        <LogoSitio className="h-6" />
                    </div>

                    <NavList items={items} />

                    <div className="mt-auto flex flex-col gap-3 p-4">
                        <div className="flex flex-col">
                            <NavItemBase current={activeUrl === "/support"} type="link" href="/support" icon={LifeBuoy01}>
                                Soporte
                            </NavItemBase>
                            <NavItemBase current={activeUrl === "/settings"} type="link" href="/settings" icon={Settings01}>
                                Configuración
                            </NavItemBase>
                        </div>

                        <NavAccountCard items={accountItems} selectedId={cuentaActual?.id} onSelect={elegirCuenta} acciones={accountActions} />
                    </div>
                </aside>
            </MobileNavigationHeader>
        </>
    );
};
