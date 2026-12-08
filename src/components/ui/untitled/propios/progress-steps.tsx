/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
import type { FC } from "react";
import { Check } from "@untitledui/icons";
import { cx } from "@/lib/cx";

export interface ProgressStep {
    id: string;
    title: string;
    description?: string;
    /** Ícono opcional para el paso actual o pendiente; el completado siempre muestra una marca. */
    icon?: FC<{ className?: string }>;
}

export interface ProgressStepsProps {
    steps: ProgressStep[];
    /** Posición (desde 0) del paso actual. Los anteriores están completados. Con un número igual a la cantidad de pasos, todos están completados. */
    current: number;
    orientation?: "horizontal" | "vertical";
    /** Nombre accesible de la lista. */
    label?: string;
    className?: string;
}

const textoEstado = { completado: "Completado", actual: "Paso actual", pendiente: "Pendiente" } as const;

export const ProgressSteps = ({ steps, current, orientation = "horizontal", label = "Progreso del flujo", className }: ProgressStepsProps) => {
    const vertical = orientation === "vertical";
    return (
        <ol aria-label={label} className={cx("m-0 flex list-none p-0", vertical ? "flex-col" : "flex-row gap-2", className)}>
            {steps.map((step, i) => {
                const estado = i < current ? "completado" : i === current ? "actual" : "pendiente";
                const ultimo = i === steps.length - 1;
                const Icono = step.icon;
                const marcador = (
                    <span
                        aria-hidden="true"
                        className={cx(
                            "flex size-8 shrink-0 items-center justify-center rounded-full ring-2 ring-inset",
                            estado === "completado" && "bg-brand-solid text-fg-white ring-transparent",
                            estado === "actual" && "bg-(color:--color-bg-primary) text-fg-brand-primary ring-brand shadow-xs",
                            estado === "pendiente" && "bg-(color:--color-bg-primary) text-fg-quaternary ring-secondary",
                        )}
                    >
                        {estado === "completado" ? <Check className="size-4" /> : Icono ? <Icono className="size-4" /> : <span className="size-2.5 rounded-full bg-current" />}
                    </span>
                );
                const linea = (
                    <span aria-hidden="true" className={cx(vertical ? "my-1 w-0.5 flex-1" : "h-0.5 flex-1", i < current ? "bg-brand-solid" : "bg-(color:--color-border-secondary)")} />
                );
                const texto = (
                    <span className={cx("min-w-0", vertical ? "pt-1 pb-6" : "mt-3 block")}>
                        <span className={cx("block text-sm font-semibold wrap-anywhere", estado === "pendiente" ? "text-(color:--color-text-tertiary)" : "text-(color:--color-text-primary)")}>
                            {step.title}
                            <span className="sr-only">. {textoEstado[estado]}</span>
                        </span>
                        {step.description && <span className="block text-sm wrap-anywhere text-(color:--color-text-tertiary)">{step.description}</span>}
                    </span>
                );
                if (vertical) {
                    return (
                        <li key={step.id} aria-current={estado === "actual" ? "step" : undefined} className="flex min-w-0 gap-3">
                            <div className="flex flex-col items-center">
                                {marcador}
                                {!ultimo && linea}
                            </div>
                            {texto}
                        </li>
                    );
                }
                return (
                    <li key={step.id} aria-current={estado === "actual" ? "step" : undefined} className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                            {marcador}
                            {!ultimo ? linea : <span className="flex-1" />}
                        </div>
                        {texto}
                    </li>
                );
            })}
        </ol>
    );
};
