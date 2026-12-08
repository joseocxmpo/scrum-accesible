/*
 * Origen: https://github.com/untitleduico/react (components/base/tags/base-components/tag-checkbox.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { cx } from "@/lib/cx";

interface TagCheckboxProps {
    size?: "sm" | "md" | "lg";
    className?: string;
    isFocused?: boolean;
    isSelected?: boolean;
    isDisabled?: boolean;
}

export const TagCheckbox = ({ className, isFocused, isSelected, isDisabled, size = "sm" }: TagCheckboxProps) => {
    return (
        <div
            className={cx(
                "flex cursor-pointer appearance-none items-center justify-center rounded bg-(color:--color-bg-primary) ring-1 ring-primary ring-inset",
                size === "sm" && "size-3.5",
                size === "md" && "size-4",
                size === "lg" && "size-4.5",
                isSelected && "bg-brand-solid ring-brand-solid",
                isDisabled && "cursor-not-allowed opacity-50",
                isDisabled && !isSelected && "bg-tertiary",
                isFocused && "outline-2 outline-offset-2 outline-focus-ring",
                className,
            )}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 14 14"
                fill="none"
                className={cx(
                    "pointer-events-none absolute text-fg-white opacity-0 transition-inherit-all",
                    size === "sm" && "size-2.5",
                    size === "md" && "size-3",
                    size === "lg" && "size-3.5",
                    isSelected && "opacity-100",
                )}
            >
                <path d="M11.6666 3.5L5.24992 9.91667L2.33325 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
};
TagCheckbox.displayName = "TagCheckbox";
