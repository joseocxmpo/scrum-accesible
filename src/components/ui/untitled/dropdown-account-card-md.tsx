/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-account-card-md.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { useState } from "react";
import { ChevronSelectorVertical, HelpCircle, LogOut01, Moon01, Plus, Settings01, User01 } from "@untitledui/icons";
import type { Selection } from "react-aria-components";
import { Button as AriaButton, SubmenuTrigger } from "react-aria-components";
import { Dropdown } from "@/components/ui/untitled/dropdown";
import { cx } from "@/lib/cx";
import { AvatarLabelGroup } from "@/components/ui/untitled/avatar-label-group";

export const DropdownAccountCardMD = () => {
    const [selectedAccount, setSelectedAccount] = useState<Selection>(new Set(["untitledui"]));
    const [selectedTheme, setSelectedTheme] = useState<Selection>(new Set(["light-mode"]));

    return (
        <Dropdown.Root>
            <AriaButton
                className={({ isPressed, isFocusVisible }) =>
                    cx(
                        "relative w-60 cursor-pointer rounded-lg bg-primary_alt p-2 text-left inset-ring-1 inset-ring-border-secondary outline-offset-2 outline-focus-ring",
                        (isPressed || isFocusVisible) && "outline-2",
                    )
                }
            >
                <AvatarLabelGroup
                    size="md"
                    initials="AT"
                    status="online"
                    title="Ana Torres"
                    subtitle="ana@ejemplo.test"
                />

                <div className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-md">
                    <ChevronSelectorVertical className="size-4 shrink-0 stroke-[2.25px] text-fg-quaternary" />
                </div>
            </AriaButton>

            <Dropdown.Popover className="w-60">
                <div className="flex flex-col border-b border-secondary px-4 py-3">
                    <p className="text-sm font-semibold text-(color:--color-text-primary)">Cuenta de ejemplo</p>
                    <p className="text-sm text-tertiary">Se renueva el 10 de agosto de 2028</p>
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

                    <Dropdown.Separator />

                    <Dropdown.Section selectionMode="single" selectedKeys={selectedAccount} onSelectionChange={setSelectedAccount}>
                        <Dropdown.SectionHeader className="px-4 pt-1.5 pb-0.5 text-xs font-semibold text-brand-secondary">Company</Dropdown.SectionHeader>

                        <Dropdown.Item id="untitledui">Equipo Alfa</Dropdown.Item>
                        <Dropdown.Item id="sisyphus">Equipo Beta</Dropdown.Item>
                    </Dropdown.Section>

                    <Dropdown.Item icon={Plus}>Nuevo equipo</Dropdown.Item>

                    <Dropdown.Separator />

                    <SubmenuTrigger>
                        <Dropdown.Item icon={LogOut01}>Cerrar sesión</Dropdown.Item>

                        <Dropdown.Popover placement="right top" offset={-6}>
                            <Dropdown.Menu>
                                <Dropdown.Item>Este dispositivo</Dropdown.Item>
                                <Dropdown.Item>Todos los dispositivos</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </SubmenuTrigger>
                </Dropdown.Menu>
                <div className="flex justify-between border-t border-secondary px-4 py-3">
                    <span className="truncate text-sm text-quaternary">&copy; Untitled UI</span>
                    <span className="text-sm text-quaternary">v12.6.8</span>
                </div>
            </Dropdown.Popover>
        </Dropdown.Root>
    );
};
