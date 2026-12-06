/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-avatar.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { useState } from "react";
import { Container, HelpCircle, LayersTwo01, LogOut01, Moon01, Settings01, User01 } from "@untitledui/icons";
import type { Selection } from "react-aria-components";
import { Button as AriaButton, SubmenuTrigger } from "react-aria-components";
import { Avatar } from "@/components/ui/untitled/avatar";
import { Button } from "@/components/ui/untitled/button";
import { Dropdown } from "@/components/ui/untitled/dropdown";
import { cx } from "@/lib/cx";
import { AvatarLabelGroup } from "@/components/ui/untitled/avatar-label-group";

export const DropdownAvatar = () => {
    const [selectedTheme, setSelectedTheme] = useState<Selection>(new Set(["light-mode"]));

    return (
        <Dropdown.Root>
            <AriaButton
                className={({ isPressed, isFocusVisible }) =>
                    cx(
                        "group relative inline-flex cursor-pointer rounded-full outline-offset-2 outline-focus-ring",
                        (isPressed || isFocusVisible) && "outline-2",
                    )
                }
            >
                <Avatar alt="Ana Torres" initials="AT" size="sm" />
            </AriaButton>

            <Dropdown.Popover className="w-60">
                <div className="flex gap-3 border-b border-secondary p-3">
                    <AvatarLabelGroup
                        size="md"
                        initials="AT"
                        status="online"
                        title="Ana Torres"
                        subtitle="ana@ejemplo.test"
                    />
                </div>
                <Dropdown.Menu>
                    <Dropdown.Item icon={User01} addon="⌘K->P">
                        Ver perfil
                    </Dropdown.Item>
                    <Dropdown.Item icon={Settings01} addon="⌘S">
                        Configuración
                    </Dropdown.Item>
                    <Dropdown.Section selectionMode="single" selectedKeys={selectedTheme} onSelectionChange={setSelectedTheme}>
                        <Dropdown.Item id="dark-mode" icon={Moon01} selectionIndicator="toggle">
                            Modo oscuro
                        </Dropdown.Item>
                    </Dropdown.Section>

                    <Dropdown.Separator />

                    <Dropdown.Item icon={LayersTwo01} addon="⌘S">
                        Novedades
                    </Dropdown.Item>

                    <SubmenuTrigger>
                        <Dropdown.Item icon={HelpCircle}>Soporte</Dropdown.Item>

                        <Dropdown.Popover placement="right top" offset={-6}>
                            <Dropdown.Menu>
                                <Dropdown.Item>Centro de ayuda</Dropdown.Item>
                                <Dropdown.Item>Contactar a soporte</Dropdown.Item>
                                <Dropdown.Item>Enviar comentarios</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </SubmenuTrigger>

                    <Dropdown.Item icon={Container}>API</Dropdown.Item>
                </Dropdown.Menu>
                <div className="flex flex-col gap-3 border-t border-secondary p-3">
                    <Button size="xs" color="secondary" iconLeading={LogOut01} className="text-center">
                        Cerrar sesión
                    </Button>
                </div>
            </Dropdown.Popover>
        </Dropdown.Root>
    );
};
