/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-search-simple.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { useState } from "react";
import { ChevronDown, SearchLg } from "@untitledui/icons";
import type { Selection } from "react-aria-components";
import { Autocomplete, SearchField, useFilter } from "react-aria-components";
import { Button } from "@/components/ui/untitled/button";
import { Dropdown } from "@/components/ui/untitled/dropdown";
import { InputBase } from "@/components/ui/untitled/input";

export const DropdownSearchSimple = () => {
    const [selectedUsers, setSelectedUsers] = useState<Selection>(new Set(["olivia", "phoenix"]));
    const { contains } = useFilter({ sensitivity: "base" });

    return (
        <Dropdown.Root>
            <Button
                size="sm"
                className="group"
                color="secondary"
                iconTrailing={(props) => <ChevronDown data-icon="trailing" {...props} className="size-4! stroke-[2.25px]!" />}
            >
                Administrar acceso
            </Button>

            <Dropdown.Popover className="w-60">
                <Autocomplete filter={contains}>
                    <SearchField className="flex gap-3 border-b border-secondary p-3">
                        <InputBase size="md" placeholder="Buscar" icon={SearchLg} />
                    </SearchField>
                    <Dropdown.Menu selectionMode="multiple" selectedKeys={selectedUsers} onSelectionChange={setSelectedUsers}>
                        <Dropdown.Item id="olivia" textValue="Ana Torres" selectionIndicator="checkbox">
                            Ana Torres
                        </Dropdown.Item>
                        <Dropdown.Item id="phoenix" textValue="Diego Rojas" selectionIndicator="checkbox">
                            Diego Rojas
                        </Dropdown.Item>
                        <Dropdown.Item id="lana" textValue="Valeria Núñez" selectionIndicator="checkbox">
                            Valeria Núñez
                        </Dropdown.Item>
                        <Dropdown.Item id="demi" textValue="Camila Ortega" selectionIndicator="checkbox">
                            Camila Ortega
                        </Dropdown.Item>
                        <Dropdown.Item id="candice" textValue="Sofía Herrera" selectionIndicator="checkbox">
                            Sofía Herrera
                        </Dropdown.Item>
                        <Dropdown.Item id="natali" textValue="Andrés Peña" selectionIndicator="checkbox">
                            Andrés Peña
                        </Dropdown.Item>
                        <Dropdown.Item id="drew" textValue="Daniela Cruz" selectionIndicator="checkbox">
                            Daniela Cruz
                        </Dropdown.Item>
                        <Dropdown.Item id="orlando" textValue="Emilio Salas" selectionIndicator="checkbox">
                            Emilio Salas
                        </Dropdown.Item>
                        <Dropdown.Item id="andi" textValue="Renata Mora" selectionIndicator="checkbox">
                            Renata Mora
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Autocomplete>
            </Dropdown.Popover>
        </Dropdown.Root>
    );
};
