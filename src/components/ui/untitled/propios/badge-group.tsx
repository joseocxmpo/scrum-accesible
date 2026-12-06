/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
"use client";

import type { FC, ReactNode } from "react";
import { ArrowRight } from "@untitledui/icons";
import { Button as AriaButton, Link as AriaLink } from "react-aria-components";
import { Badge } from "@/components/ui/untitled/badge";
import { cx } from "@/lib/cx";

type Color = "brand" | "gray" | "error" | "warning" | "success";

const colores: Record<Color, string> = {
    brand: "bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200",
    gray: "bg-utility-neutral-50 text-utility-neutral-700 ring-utility-neutral-200",
    error: "bg-utility-red-50 text-utility-red-700 ring-utility-red-200",
    warning: "bg-utility-yellow-50 text-utility-yellow-700 ring-utility-yellow-200",
    success: "bg-utility-green-50 text-utility-green-700 ring-utility-green-200",
};

export interface BadgeGroupProps {
    color?: Color;
    size?: "md" | "lg";
    /** Texto de la insignia interna, por ejemplo "Nuevo". */
    addon: string;
    /** Texto principal, por ejemplo "8 pendientes". */
    children: ReactNode;
    /** Ícono opcional; por defecto una flecha cuando es enlace o botón. */
    icon?: FC<{ className?: string }>;
    /** `antes` pone la insignia interna antes del texto (por defecto); `despues` la pone al final. */
    addonPosition?: "antes" | "despues";
    /** Si se pasa, es un enlace. */
    href?: string;
    /** Si se pasa (sin `href`), es un botón. */
    onPress?: () => void;
    className?: string;
}

export const BadgeGroup = ({ color = "brand", size = "md", addon, children, icon, addonPosition = "antes", href, onPress, className }: BadgeGroupProps) => {
    const interactivo = Boolean(href || onPress);
    const Icono = icon ?? (interactivo ? ArrowRight : undefined);
    const clases = cx(
        "inline-flex max-w-full items-center gap-2 rounded-full ring-1 ring-inset",
        size === "md" ? "py-1 pr-2.5 pl-1 text-sm font-medium" : "py-1 pr-3 pl-1 text-md font-medium",
        addonPosition === "despues" && (size === "md" ? "pr-1 pl-2.5" : "pr-1 pl-3"),
        colores[color],
        interactivo && "cursor-pointer outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
    );
    const insignia = (
        <Badge type="pill-color" color={color} size={size === "md" ? "sm" : "md"} className="bg-(color:--color-bg-primary)">
            {addon}
        </Badge>
    );
    const contenido = (
        <>
            {addonPosition === "antes" && insignia}
            <span className="min-w-0 wrap-anywhere">{children}</span>
            {Icono && <Icono aria-hidden="true" className="size-4 shrink-0" />}
            {addonPosition === "despues" && insignia}
        </>
    );
    if (href) return <AriaLink href={href} className={clases}>{contenido}</AriaLink>;
    if (onPress) return <AriaButton onPress={onPress} className={clases}>{contenido}</AriaButton>;
    return <span className={clases}>{contenido}</span>;
};
