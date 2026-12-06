/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
import type { FC, ReactNode } from "react";
import { AlertCircle, AlertTriangle, CheckCircle, InfoCircle } from "@untitledui/icons";
import { CloseButton } from "@/components/ui/untitled/close-button";
import { FeaturedIcon } from "@/components/ui/untitled/featured-icon";
import { cx } from "@/lib/cx";

export type AvisoColor = "gray" | "brand" | "error" | "warning" | "success";

export const iconosAviso: Record<AvisoColor, FC<{ className?: string }>> = {
    gray: InfoCircle,
    brand: InfoCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    success: CheckCircle,
};

/** Colores de la caja del aviso en línea. */
export const cajaAviso: Record<AvisoColor, { caja: string; titulo: string; texto: string }> = {
    gray: { caja: "bg-(color:--color-bg-primary) ring-1 ring-inset ring-primary", titulo: "text-(color:--color-text-primary)", texto: "text-(color:--color-text-tertiary)" },
    brand: { caja: "bg-utility-brand-50 ring-1 ring-inset ring-utility-brand-200", titulo: "text-utility-brand-700", texto: "text-utility-brand-700" },
    error: { caja: "bg-utility-red-50 ring-1 ring-inset ring-utility-red-200", titulo: "text-utility-red-700", texto: "text-utility-red-700" },
    warning: { caja: "bg-utility-yellow-50 ring-1 ring-inset ring-utility-yellow-200", titulo: "text-utility-yellow-700", texto: "text-utility-yellow-700" },
    success: { caja: "bg-utility-green-50 ring-1 ring-inset ring-utility-green-200", titulo: "text-utility-green-700", texto: "text-utility-green-700" },
};

export interface AlertProps {
    color?: AvisoColor;
    title: string;
    children?: ReactNode;
    /** Ícono propio; por defecto depende del color. */
    icon?: FC<{ className?: string }>;
    /** Acciones (botones o enlaces) bajo el texto. */
    actions?: ReactNode;
    /** Si se pasa, aparece el botón de cerrar. */
    onClose?: () => void;
    /** `status` (por defecto) avisa sin interrumpir; `alert` solo para un error que exige atención inmediata. */
    role?: "status" | "alert";
    className?: string;
}

export const Alert = ({ color = "gray", title, children, icon, actions, onClose, role = "status", className }: AlertProps) => {
    const c = cajaAviso[color];
    return (
        <div role={role} className={cx("flex min-w-0 items-start gap-3 rounded-xl p-4 shadow-xs", c.caja, className)}>
            <FeaturedIcon size="sm" theme="light" color={color} icon={icon ?? iconosAviso[color]} />
            <div className="min-w-0 flex-1">
                <p className={cx("m-0 text-sm font-semibold wrap-break-word", c.titulo)}>{title}</p>
                {children && <div className={cx("mt-1 text-sm wrap-break-word", c.texto)}>{children}</div>}
                {actions && <div className="mt-3 flex flex-wrap items-center gap-3">{actions}</div>}
            </div>
            {onClose && <CloseButton size="xs" label="Cerrar aviso" onPress={onClose} className="-mt-1 -mr-1 shrink-0" />}
        </div>
    );
};
