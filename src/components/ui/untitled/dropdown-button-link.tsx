/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-button-link.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { useState } from "react";
import { ChevronDown, Trash01 } from "@untitledui/icons";
import { Button as AriaButton } from "react-aria-components";
import { Dropdown } from "@/components/ui/untitled/dropdown";
import { cx } from "@/lib/cx";

const permissions = [
    { id: "owner", label: "Owner" },
    { id: "can-edit", label: "Puede editar" },
    { id: "can-view", label: "Puede ver" },
];

export const DropdownButtonLink = () => {
    const [selectedPermission, setSelectedPermission] = useState<string>("can-edit");

    return (
        <Dropdown.Root>
            <AriaButton
                className={({ isPressed, isFocusVisible }) =>
                    cx(
                        "flex cursor-pointer items-center gap-1 rounded text-sm font-semibold text-tertiary outline-0 outline-offset-2 outline-focus-ring",
                        (isPressed || isFocusVisible) && "outline-2",
                    )
                }
            >
                {permissions.find((permission) => permission.id === selectedPermission.toString())?.label}
                <ChevronDown className="size-3 shrink-0 stroke-3 text-fg-quaternary" />
            </AriaButton>

            <Dropdown.Popover className="w-40">
                <Dropdown.Menu>
                    <Dropdown.Section
                        selectionMode="single"
                        selectedKeys={[selectedPermission]}
                        onSelectionChange={(keys) => setSelectedPermission(typeof keys === "string" ? keys : (Array.from(keys)[0] as string))}
                    >
                        {permissions.map((permission) => (
                            <Dropdown.Item key={permission.id} id={permission.id}>
                                {permission.label}
                            </Dropdown.Item>
                        ))}
                    </Dropdown.Section>
                    <Dropdown.Separator />
                    <Dropdown.Section>
                        <Dropdown.Item icon={Trash01}>Eliminar</Dropdown.Item>
                    </Dropdown.Section>
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
    );
};
