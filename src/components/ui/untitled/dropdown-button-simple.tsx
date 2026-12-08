/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-button-simple.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { ChevronDown } from "@untitledui/icons";
import { SubmenuTrigger } from "react-aria-components";
import { Button } from "@/components/ui/untitled/button";
import { Dropdown } from "@/components/ui/untitled/dropdown";

export const DropdownButtonSimple = () => (
    <Dropdown.Root>
        <Button size="sm" color="secondary" iconTrailing={ChevronDown} className="group *:data-icon:size-4 *:data-icon:stroke-[2.25px]!">
            Cuenta
        </Button>

        <Dropdown.Popover className="w-54">
            <Dropdown.Menu>
                <Dropdown.Section>
                    <Dropdown.Item addon="⌘X">Cortar</Dropdown.Item>
                    <Dropdown.Item addon="⌘C">Copiar</Dropdown.Item>
                    <Dropdown.Item addon="⌘V">Pegar</Dropdown.Item>
                </Dropdown.Section>
                <Dropdown.Separator />
                <Dropdown.Section>
                    <Dropdown.Item>Editar</Dropdown.Item>
                    <Dropdown.Item>Duplicar</Dropdown.Item>
                    <Dropdown.Item>Eliminar</Dropdown.Item>
                </Dropdown.Section>
                <Dropdown.Separator />
                <Dropdown.Section>
                    <SubmenuTrigger>
                        <Dropdown.Item>Ver detalles</Dropdown.Item>
                        <Dropdown.Popover placement="right top" offset={-6} className="w-50">
                            <Dropdown.Menu>
                                <Dropdown.Item>Compartir</Dropdown.Item>
                                <Dropdown.Item>Guardar como</Dropdown.Item>
                                <Dropdown.Item>Archivar</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </SubmenuTrigger>
                </Dropdown.Section>
            </Dropdown.Menu>
        </Dropdown.Popover>
    </Dropdown.Root>
);
