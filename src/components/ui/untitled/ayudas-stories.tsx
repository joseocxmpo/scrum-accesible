/*
 * Ayudas solo para stories de la librería (no se importan desde páginas).
 * - MarcoApp: contenedor con `transform` para que las barras con `position: fixed` de Untitled UI
 *   queden dentro del marco de la story y no se salgan del lienzo de Storybook.
 * - ConRutaActiva: simula el enrutador (React Aria llama a navigate con el href pulsado), guarda la URL activa
 *   y evita que un clic recargue el iframe de Storybook.
 */
import { useState, type ReactNode } from "react";
import { RouterProvider } from "react-aria-components";

export const MarcoApp = ({ children, alto = 640, className }: { children: ReactNode; alto?: number; className?: string }) => (
    <div style={{ height: alto, transform: "translateZ(0)" }} className={`relative w-full overflow-hidden bg-(color:--color-bg-primary) ${className ?? ""}`}>
        {children}
    </div>
);

export const ConRutaActiva = ({ inicial, children }: { inicial: string; children: (url: string) => ReactNode }) => {
    const [url, setUrl] = useState(inicial);
    return <RouterProvider navigate={(href) => setUrl(String(href))}>{children(url)}</RouterProvider>;
};

/** Contenido de página de ejemplo (texto inventado) para ver las barras de navegación en un diseño completo. */
export const PaginaEjemplo = ({ titulo = "Tablero del sprint" }: { titulo?: string }) => (
    <main className="flex-1 overflow-auto p-6">
        <h1 className="text-xl font-semibold text-(color:--color-text-primary)">{titulo}</h1>
        <p className="mt-1 max-w-prose text-sm text-tertiary">Contenido de ejemplo para ver cómo convive la navegación con la página. Los datos son inventados.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {["Pendientes", "En curso", "Hechos"].map((columna, i) => (
                <section key={columna} aria-label={columna} className="rounded-xl border border-secondary p-4">
                    <h2 className="text-sm font-semibold text-(color:--color-text-primary)">{columna}</h2>
                    <p className="mt-2 text-display-xs font-semibold text-(color:--color-text-primary)">{[8, 3, 12][i]}</p>
                </section>
            ))}
        </div>
    </main>
);
