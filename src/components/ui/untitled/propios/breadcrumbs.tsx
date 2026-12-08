/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
"use client";

import { Fragment, useState } from "react";
import { ChevronRight, DotsHorizontal, SlashDivider } from "@untitledui/icons";
import { Link as AriaLink } from "react-aria-components";
import { cx } from "@/lib/cx";

export interface BreadcrumbItem {
    id: string;
    label: string;
    /** Sin `href` el elemento es solo texto (el último siempre lo es). */
    href?: string;
}

export interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    /** `texto` es plano; `fondo` agrupa la ruta sobre un fondo suave. */
    variant?: "texto" | "fondo";
    separator?: "chevron" | "barra";
    /** Nombre accesible de la navegación. */
    label?: string;
    className?: string;
}

/** En anchos menores a 28rem (del propio contenedor) y con más de 3 elementos se muestra primero, "…" y último. */
export const Breadcrumbs = ({ items, variant = "texto", separator = "chevron", label = "Ruta", className }: BreadcrumbsProps) => {
    const [abierto, setAbierto] = useState(false);
    const Sep = separator === "chevron" ? ChevronRight : SlashDivider;
    const colapsable = items.length > 3;
    const fondo = variant === "fondo";

    return (
        <nav aria-label={label} className={cx("@container", fondo && "inline-block max-w-full", className)}>
            <ol className={cx("m-0 flex min-w-0 list-none flex-wrap items-center gap-x-1.5 gap-y-1 p-0", fondo && "rounded-lg bg-(color:--color-bg-secondary) p-1")}>
                {items.map((item, i) => {
                    const primero = i === 0;
                    const ultimo = i === items.length - 1;
                    const oculto = colapsable && !abierto && !primero && !ultimo;
                    const pastilla = fondo ? "rounded-md px-2 py-1" : "rounded px-0.5";
                    return (
                        <Fragment key={item.id}>
                            {colapsable && !abierto && i === 1 && (
                                <li className="flex items-center gap-1.5 @md:hidden">
                                    <button
                                        type="button"
                                        aria-expanded={false}
                                        aria-label="Mostrar toda la ruta"
                                        onClick={() => setAbierto(true)}
                                        className={cx("flex cursor-pointer items-center text-(color:--color-text-tertiary) outline-focus-ring hover:text-(color:--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-2", pastilla)}
                                    >
                                        <DotsHorizontal aria-hidden="true" className="size-5" />
                                    </button>
                                    <Sep aria-hidden="true" className="size-4 shrink-0 text-fg-quaternary" />
                                </li>
                            )}
                            <li className={cx("min-w-0 items-center gap-1.5", oculto ? "hidden @md:flex" : "flex")}>
                            {ultimo || !item.href ? (
                                <span
                                    aria-current={ultimo ? "page" : undefined}
                                    className={cx("text-sm font-semibold wrap-anywhere", ultimo ? "text-(color:--color-text-primary)" : "text-(color:--color-text-tertiary)", pastilla, fondo && ultimo && "bg-(color:--color-bg-primary) shadow-xs ring-1 ring-primary ring-inset")}
                                >
                                    {item.label}
                                </span>
                            ) : (
                                <AriaLink
                                    href={item.href}
                                    className={cx("text-sm font-semibold wrap-anywhere text-(color:--color-text-tertiary) outline-focus-ring hover:text-(color:--color-text-primary) focus-visible:outline-2 focus-visible:outline-offset-2", pastilla)}
                                >
                                    {item.label}
                                </AriaLink>
                            )}
                            {!ultimo && <Sep aria-hidden="true" className="size-4 shrink-0 text-fg-quaternary" />}
                            </li>
                        </Fragment>
                    );
                })}
            </ol>
        </nav>
    );
};
