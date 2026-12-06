/*
 * Origen: https://github.com/untitleduico/react (components/base/dropdown/dropdown-account-breadcrumb.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import { useState } from "react";
import { ChevronSelectorVertical } from "@untitledui/icons";
import { Button as AriaButton, MenuItem as AriaMenuItem } from "react-aria-components";
import { Avatar } from "@/components/ui/untitled/avatar";
import { Dropdown } from "@/components/ui/untitled/dropdown";
import { cx } from "@/lib/cx";
import { RadioButtonBase } from "@/components/ui/untitled/radio-buttons";

const accounts = [
    {
        id: "caitlyn",
        name: "Lucía Soto",
        email: "lucia@ejemplo.test",
        initials: "LS",
        status: "online",
    },
    {
        id: "sienna",
        name: "Mateo Vargas",
        email: "mateo@ejemplo.test",
        initials: "MV",
        status: "online",
    },
];

export const DropdownAccountBreadcrumb = () => {
    const [selectedAccountKey, setSelectedAccountKey] = useState<string>("caitlyn");

    const selectedAccount = accounts.find((account) => account.id === selectedAccountKey);

    return (
        <Dropdown.Root>
            <AriaButton
                className={({ isPressed, isFocusVisible }) =>
                    cx(
                        "flex cursor-pointer items-center gap-1.5 rounded-lg outline-0 outline-offset-2 outline-focus-ring",
                        (isPressed || isFocusVisible) && "outline-2",
                    )
                }
            >
                <div className="flex rounded-lg bg-(color:--color-bg-primary) p-0.5 ring-[0.5px] ring-secondary ring-inset">
                    <Avatar size="xs" initials={selectedAccount?.initials} className="shadow-md" contentClassName="rounded-md before:hidden" />
                </div>
                <span className="text-sm font-semibold text-(color:--color-text-primary)">{selectedAccount?.name}</span>

                <ChevronSelectorVertical className="size-3 shrink-0 stroke-3 text-fg-quaternary" />
            </AriaButton>

            <Dropdown.Popover className="w-62" placement="bottom left">
                <Dropdown.Menu
                    disallowEmptySelection
                    selectionMode="single"
                    selectedKeys={[selectedAccountKey]}
                    onSelectionChange={(keys) => setSelectedAccountKey(Array.from(keys).join())}
                    className="flex flex-col gap-1 px-1.5 py-1.5"
                >
                    {accounts.map((account) => (
                        <AriaMenuItem
                            id={account.id}
                            key={account.name}
                            textValue={account.name}
                            className={(state) =>
                                cx(
                                    "relative w-full cursor-pointer rounded-md px-2 py-2 text-left outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover focus:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
                                    state.isSelected && "bg-primary_hover",
                                )
                            }
                        >
                            {({ isSelected }) => (
                                <>
                                    <figure className="group flex min-w-0 flex-1 items-center gap-1.5">
                                        <div className="flex rounded-[10px] bg-(color:--color-bg-primary) p-0.5 ring-[0.5px] ring-secondary ring-inset">
                                            <Avatar size="sm" initials={account.initials} className="shadow-md" contentClassName="rounded-lg before:hidden" />
                                        </div>
                                        <figcaption className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-(color:--color-text-primary)">{account.name}</p>
                                            <p className="truncate text-sm text-tertiary">{account.email}</p>
                                        </figcaption>
                                    </figure>
                                    <RadioButtonBase isSelected={isSelected} className="absolute top-2 right-2" />
                                </>
                            )}
                        </AriaMenuItem>
                    ))}
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
    );
};
