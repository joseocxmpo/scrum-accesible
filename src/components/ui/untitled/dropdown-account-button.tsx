/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-account-button.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Cambio de API (propio): ya no trae cuentas, atajos ni acciones fijas. Recibe `items` (cuentas), `selectedId`, `onSelect` y `acciones`
 *   ({id, label, icon, onAction}); `variante="avatar"` lo deja como avatar redondo para barras delgadas, con `placement` configurable.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { useState } from "react";
import { ChevronDown } from "@untitledui/icons";
import type { Placement, Selection } from "react-aria-components";
import { Button as AriaButton } from "react-aria-components";
import { Avatar } from "@/components/ui/untitled/avatar";
import { Button } from "@/components/ui/untitled/button";
import { Dropdown } from "@/components/ui/untitled/dropdown";
import type { NavAccountAction, NavAccountType } from "@/components/ui/untitled/nav-account-card";
import { cx } from "@/lib/cx";

export interface DropdownAccountButtonProps {
    /** Cuentas que se ofrecen en "Cambiar de cuenta". No hay cuentas por defecto; sin cuentas la sección no aparece. */
    items?: NavAccountType[];
    /** `id` de la cuenta actual. Si no se da, se usa la primera de `items` (y se recuerda la elección). */
    selectedId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelect?: (id: string) => void;
    /** Acciones opcionales (por ejemplo "Cerrar sesión") al pie del menú. */
    acciones?: NavAccountAction[];
    /** `boton`: botón con texto y flecha. `avatar`: avatar redondo para barras delgadas. */
    variante?: "boton" | "avatar";
    /** Texto del botón en la variante `boton`. */
    label?: string;
    /** Dónde se abre el menú. En `avatar` el valor por defecto es "right bottom". */
    placement?: Placement;
}

export const DropdownAccountButton = ({
    items = [],
    selectedId,
    onSelect,
    acciones = [],
    variante = "boton",
    label = "Cuenta",
    placement,
}: DropdownAccountButtonProps) => {
    const [interno, setInterno] = useState<string | undefined>(undefined);
    const actualId = selectedId ?? interno ?? items[0]?.id;
    const actual = items.find((account) => account.id === actualId);

    const alElegir = (keys: Selection) => {
        if (keys === "all") return;
        const id = [...keys][0];
        if (id === undefined) return;
        setInterno(String(id));
        onSelect?.(String(id));
    };

    return (
        <Dropdown.Root>
            {variante === "avatar" ? (
                <AriaButton
                    aria-label={actual ? `Menú de la cuenta de ${actual.nombre}` : "Menú de la cuenta"}
                    className={({ isPressed, isFocusVisible }) =>
                        cx("group relative inline-flex cursor-pointer rounded-full outline-offset-2 outline-focus-ring", (isPressed || isFocusVisible) && "outline-2")
                    }
                >
                    {/* Sin iniciales: el texto visible de un botón debe estar en su nombre accesible (axe: label-content-name-mismatch). */}
                    <Avatar border status={actual?.estado} size="md" alt={actual?.nombre ?? ""} />
                </AriaButton>
            ) : (
                <Button
                    size="sm"
                    className="group"
                    color="secondary"
                    iconTrailing={(props) => <ChevronDown data-icon="trailing" {...props} className="size-4! stroke-[2.25px]!" />}
                >
                    {label}
                </Button>
            )}

            <Dropdown.Popover className="w-60 rounded-b-xl bg-secondary_alt" placement={placement ?? (variante === "avatar" ? "right bottom" : undefined)}>
                <Dropdown.Menu aria-label="Menú de la cuenta" className="rounded-xl bg-(color:--color-bg-primary) ring-1 ring-secondary">
                    {items.length > 0 && (
                        <Dropdown.Section selectionMode="single" disallowEmptySelection selectedKeys={new Set(actualId ? [actualId] : [])} onSelectionChange={alElegir}>
                            <Dropdown.SectionHeader className="px-4 pt-1.5 pb-0.5 text-xs font-semibold text-brand-secondary">
                                Cambiar de cuenta
                            </Dropdown.SectionHeader>
                            {items.map((account) => (
                                <Dropdown.Item key={account.id} id={account.id} selectionIndicator="radio" textValue={account.nombre}>
                                    {account.nombre}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Section>
                    )}
                    {items.length > 0 && acciones.length > 0 && <Dropdown.Separator />}
                    {acciones.map((accion) => (
                        <Dropdown.Item key={accion.id} id={accion.id} icon={accion.icon} onAction={accion.onAction}>
                            {accion.label}
                        </Dropdown.Item>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
    );
};
