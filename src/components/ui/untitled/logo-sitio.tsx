/*
 * Pieza propia del sitio (no viene de Untitled UI): logotipo de texto "Scrum Accesible".
 * Sustituye a untitledui-logo y untitledui-logo-minimal, que son marcas de Untitled UI y no se redistribuyen.
 * Solo usa tokens de src/styles/theme.css: bg-brand-solid y text-primary_on-brand para la marca, text-(color:--color-text-primary) para el nombre.
 */
import type { HTMLAttributes } from "react";
import { Check } from "@untitledui/icons";
import { cx } from "@/lib/cx";

/** Logotipo completo: marca y nombre. El tamaño lo da la altura (h-6 por defecto en las barras). */
export const LogoSitio = (props: HTMLAttributes<HTMLElement>) => {
    return (
        <div {...props} className={cx("flex h-8 w-max items-center gap-2 overflow-visible", props.className)}>
            <LogoSitioMinimo className="aspect-square h-full w-auto shrink-0" />
            <span className="text-md leading-none font-semibold whitespace-nowrap text-(color:--color-text-primary)">Scrum Accesible</span>
        </div>
    );
};

/**
 * Solo la marca (un cuadro con una palomita), para la barra lateral delgada. Sin letras a propósito: el texto visible
 * de un enlace debe estar en su nombre accesible (axe: label-content-name-mismatch). Es decorativa.
 */
export const LogoSitioMinimo = (props: HTMLAttributes<HTMLElement>) => {
    return (
        <div
            {...props}
            aria-hidden="true"
            className={cx("flex items-center justify-center rounded-md bg-brand-solid text-primary_on-brand", props.className)}
        >
            <Check className="size-[70%] stroke-[2.5px]" />
        </div>
    );
};
