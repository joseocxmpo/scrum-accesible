/*
 * Origen: https://github.com/untitleduico/react (components/base/progress-indicators/simple-circle.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

export const CircleProgressBar = (props: {
    /** How far along the progress is. Its position between `min` and `max` sets the length of the filled arc and the percentage shown in the middle of the circle. */
    value: number;
    /**
     * Lower bound of the range `value` is measured against.
     * @default 0
     */
    min?: 0;
    /**
     * Upper bound of the range `value` is measured against.
     * @default 100
     */
    max?: 100;
}) => {
    const { value, min = 0, max = 100 } = props;
    const percentage = ((value - min) * 100) / (max - min);

    return (
        <div role="progressbar" aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} className="relative flex w-max items-center justify-center">
            <span className="absolute text-sm font-medium text-(color:--color-text-primary)">{percentage}%</span>
            <svg className="size-16 -rotate-90" viewBox="0 0 60 60">
                <circle className="stroke-bg-quaternary" cx="30" cy="30" r="26" fill="none" strokeWidth="6" />
                <circle
                    className="stroke-fg-brand-primary"
                    style={{
                        strokeDashoffset: `calc(100 - ${percentage})`,
                    }}
                    cx="30"
                    cy="30"
                    r="26"
                    fill="none"
                    strokeWidth="6"
                    strokeDasharray="100"
                    pathLength="100"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
};
