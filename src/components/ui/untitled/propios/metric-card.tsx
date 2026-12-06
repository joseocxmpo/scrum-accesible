/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
import { useId, type FC, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Minus } from "@untitledui/icons";
import { cx } from "@/lib/cx";

export interface MetricTrend {
    /** Texto del cambio, por ejemplo "12 %". */
    value: string;
    direction: "sube" | "baja" | "igual";
    /** Si el cambio es bueno o malo (bajar los defectos es positivo). El color nunca es la única señal: siempre hay flecha y texto. */
    tone?: "positivo" | "negativo" | "neutro";
    /** Comparación, por ejemplo "frente al Sprint anterior". */
    label?: string;
}

export interface MetricCardProps {
    title: string;
    value: string;
    trend?: MetricTrend;
    /** Texto de apoyo bajo el valor. */
    description?: string;
    /** Acción opcional, por ejemplo un enlace "Ver detalle". */
    action?: ReactNode;
    icon?: FC<{ className?: string }>;
    className?: string;
}

const tonos = {
    positivo: "text-utility-green-700",
    negativo: "text-utility-red-700",
    neutro: "text-(color:--color-text-tertiary)",
} as const;
const flechas = { sube: ArrowUp, baja: ArrowDown, igual: Minus } as const;
const palabras = { sube: "Subió", baja: "Bajó", igual: "Sin cambio" } as const;

export const MetricCard = ({ title, value, trend, description, action, icon: Icono, className }: MetricCardProps) => {
    const id = useId();
    const Flecha = trend ? flechas[trend.direction] : null;
    return (
        <div role="group" aria-labelledby={id} className={cx("flex min-w-0 flex-col gap-4 rounded-xl bg-(color:--color-bg-primary) p-5 shadow-xs ring-1 ring-secondary ring-inset", className)}>
            <div className="flex items-start justify-between gap-3">
                <p id={id} className="m-0 text-sm font-medium wrap-break-word text-(color:--color-text-tertiary)">{title}</p>
                {Icono && <Icono aria-hidden="true" className="size-5 shrink-0 text-fg-quaternary" />}
            </div>
            <p className="m-0 text-display-sm font-semibold wrap-anywhere text-(color:--color-text-primary)">{value}</p>
            {(trend || description) && (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    {trend && Flecha && (
                        <span className={cx("inline-flex items-center gap-1 font-medium", tonos[trend.tone ?? "neutro"])}>
                            <Flecha aria-hidden="true" className="size-4" />
                            <span className="sr-only">{palabras[trend.direction]} </span>
                            {trend.value}
                        </span>
                    )}
                    {trend?.label && <span className="text-(color:--color-text-tertiary)">{trend.label}</span>}
                    {description && <span className="text-(color:--color-text-tertiary)">{description}</span>}
                </div>
            )}
            {action && <div className="border-t border-secondary pt-3">{action}</div>}
        </div>
    );
};
