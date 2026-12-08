/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
import type { FC, ReactNode } from "react";
import { CloseButton } from "@/components/ui/untitled/close-button";
import { FeaturedIcon } from "@/components/ui/untitled/featured-icon";
import { cx } from "@/lib/cx";
import { iconosAviso, type AvisoColor } from "./alert";

export interface NotificationProps {
    color?: AvisoColor;
    title: string;
    children?: ReactNode;
    icon?: FC<{ className?: string }>;
    actions?: ReactNode;
    onClose?: () => void;
    className?: string;
}

/**
 * Tarjeta de notificación flotante. Va dentro de `NotificationRegion`, que es la que anuncia los cambios.
 * No se cierra sola: cerrar el aviso es decisión de la persona (sin límite de tiempo).
 */
export const Notification = ({ color = "gray", title, children, icon, actions, onClose, className }: NotificationProps) => (
    <div className={cx("pointer-events-auto flex w-full min-w-0 items-start gap-3 rounded-xl bg-(color:--color-bg-primary) p-4 shadow-lg ring-1 ring-secondary ring-inset", className)}>
        <FeaturedIcon size="md" theme="modern" color={color === "gray" ? "gray" : color} icon={icon ?? iconosAviso[color]} />
        <div className="min-w-0 flex-1">
            <p className="m-0 text-sm font-semibold wrap-break-word text-(color:--color-text-primary)">{title}</p>
            {children && <div className="mt-1 text-sm wrap-break-word text-(color:--color-text-tertiary)">{children}</div>}
            {actions && <div className="mt-3 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
        {onClose && <CloseButton size="xs" label="Cerrar notificación" onPress={onClose} className="-mt-1 -mr-1 shrink-0" />}
    </div>
);

const posiciones = {
    "arriba-derecha": "fixed top-4 right-4 left-4 sm:left-auto",
    "abajo-derecha": "fixed right-4 bottom-4 left-4 sm:left-auto",
    "abajo-centro": "fixed right-4 bottom-4 left-4 mx-auto",
    estatica: "relative",
} as const;

export interface NotificationRegionProps {
    children?: ReactNode;
    /** `estatica` la deja en el flujo (útil en pruebas y stories). */
    position?: keyof typeof posiciones;
    label?: string;
    className?: string;
}

/** Región aria-live polite: debe existir en la página antes de que aparezcan las notificaciones. */
export const NotificationRegion = ({ children, position = "abajo-derecha", label = "Notificaciones", className }: NotificationRegionProps) => (
    <div
        role="region"
        aria-live="polite"
        aria-label={label}
        className={cx("z-50 flex max-w-sm flex-col gap-3", posiciones[position], position !== "estatica" && "pointer-events-none", className)}
    >
        {children}
    </div>
);
