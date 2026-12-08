/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/base-components/nav-account-card.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: rutas de importación (cx, utilidades y componentes hermanos de esta carpeta) y clases puente de tokens; textos de interfaz
 *   traducidos al español y datos de ejemplo inventados (sin fotos ni personas reales) donde el original traía inglés o muestras; la marca de Untitled se cambia por logo-sitio.
 * Cambio de accesibilidad: el botón del menú de la cuenta lleva aria-label (axe: button-name).
 * Cambio de API (propio): el menú ya no trae cuentas, atajos ni acciones fijas del demo de Untitled. Recibe `items` (cuentas con
 *   id, nombre, detalle, iniciales y estado), `selectedId`, `onSelect` y `acciones` (lista de {id, label, icon, onAction}); sin cuentas no
 *   muestra la sección "Cambiar de cuenta". Los textos van en español. Elegir una cuenta o acción cierra el menú.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import type { FC, HTMLAttributes } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronSelectorVertical } from "@untitledui/icons";
import { useFocusManager } from "react-aria";
import type { DialogProps as AriaDialogProps, Placement as AriaPlacement } from "react-aria-components";
import { Button as AriaButton, Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Popover as AriaPopover } from "react-aria-components";
import { AvatarLabelGroup } from "@/components/ui/untitled/avatar-label-group";
import { RadioButtonBase } from "@/components/ui/untitled/radio-buttons";
import { useBreakpoint } from "@/lib/use-breakpoint";
import { cx } from "@/lib/cx";

export type NavAccountType = {
    /** Identificador único de la cuenta. */
    id: string;
    /** Nombre de la persona o espacio. */
    nombre: string;
    /** Línea secundaria (correo, rol o equipo). */
    detalle: string;
    /** Iniciales que muestra el avatar (sin fotos de personas). */
    iniciales: string;
    /** Estado para el indicador del avatar. */
    estado?: "online" | "offline";
};

export type NavAccountAction = {
    /** Identificador único de la acción. */
    id: string;
    /** Texto visible de la acción. */
    label: string;
    /** Ícono opcional al inicio. */
    icon?: FC<{ className?: string }>;
    /** Se ejecuta al activar la acción; el menú se cierra después. */
    onAction: () => void;
};

export interface NavAccountMenuProps extends AriaDialogProps {
    /** Clases extra para el diálogo del menú. */
    className?: string;
    /** Cuentas que se ofrecen en "Cambiar de cuenta". Sin cuentas, la sección no aparece. */
    items?: NavAccountType[];
    /** `id` de la cuenta actual: su fila queda marcada. */
    selectedId?: string;
    /** Se llama con el `id` de la cuenta elegida. */
    onSelect?: (id: string) => void;
    /** Acciones opcionales al pie (por ejemplo "Cerrar sesión"). */
    acciones?: NavAccountAction[];
}

export const NavAccountMenu = ({ className, items = [], selectedId, onSelect, acciones = [], ...dialogProps }: NavAccountMenuProps) => {
    const focusManager = useFocusManager();
    const dialogRef = useRef<HTMLDivElement>(null);

    const onKeyDown = useCallback(
        (e: KeyboardEvent) => {
            switch (e.key) {
                case "ArrowDown":
                    e.preventDefault();
                    focusManager?.focusNext({ tabbable: true, wrap: true });
                    break;
                case "ArrowUp":
                    e.preventDefault();
                    focusManager?.focusPrevious({ tabbable: true, wrap: true });
                    break;
            }
        },
        [focusManager],
    );

    useEffect(() => {
        const element = dialogRef.current;
        if (element) {
            element.addEventListener("keydown", onKeyDown);
        }

        return () => {
            if (element) {
                element.removeEventListener("keydown", onKeyDown);
            }
        };
    }, [onKeyDown]);

    return (
        <AriaDialog
            aria-label="Menú de la cuenta"
            {...dialogProps}
            ref={dialogRef}
            className={cx("w-66 rounded-xl bg-secondary_alt shadow-lg ring ring-secondary_alt outline-hidden", className)}
        >
            {({ close }) => (
                <div className="rounded-xl bg-(color:--color-bg-primary) ring-1 ring-secondary">
                    {items.length > 0 && (
                        <div className="flex flex-col gap-0.5 py-1.5">
                            <div className="px-3 pt-1.5 pb-1 text-xs font-semibold text-tertiary">Cambiar de cuenta</div>

                            <div className="flex flex-col gap-0.5 px-1.5">
                                {items.map((account) => (
                                    <button
                                        key={account.id}
                                        type="button"
                                        aria-pressed={account.id === selectedId}
                                        onClick={() => {
                                            onSelect?.(account.id);
                                            close();
                                        }}
                                        className={cx(
                                            "relative w-full cursor-pointer rounded-md px-2 py-1.5 text-left outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover focus:z-10 focus-visible:outline-2 focus-visible:outline-offset-2",
                                            account.id === selectedId && "bg-primary_hover",
                                        )}
                                    >
                                        <AvatarLabelGroup
                                            status={account.estado}
                                            size="md"
                                            initials={account.iniciales}
                                            title={account.nombre}
                                            subtitle={account.detalle}
                                        />

                                        <RadioButtonBase isSelected={account.id === selectedId} className="absolute top-2 right-2" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {acciones.length > 0 && (
                        <div className={cx("flex flex-col gap-0.5 py-1.5", items.length > 0 && "border-t border-secondary")}>
                            {acciones.map((accion) => (
                                <NavAccountCardMenuItem
                                    key={accion.id}
                                    label={accion.label}
                                    icon={accion.icon}
                                    onClick={() => {
                                        accion.onAction();
                                        close();
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </AriaDialog>
    );
};

const NavAccountCardMenuItem = ({
    icon: Icon,
    label,
    ...buttonProps
}: {
    /** Icon rendered at the leading edge of the item, before the label. */
    icon?: FC<{ className?: string }>;
    /** Text of the menu item. */
    label: string;
} & HTMLAttributes<HTMLButtonElement>) => {
    return (
        <button type="button" {...buttonProps} className={cx("group/item w-full cursor-pointer px-1.5 focus:outline-hidden", buttonProps.className)}>
            <div
                className={cx(
                    "flex w-full items-center justify-between gap-3 rounded-md p-2 group-hover/item:bg-primary_hover",
                    // Focus styles.
                    "outline-focus-ring group-focus-visible/item:outline-2 group-focus-visible/item:outline-offset-2",
                )}
            >
                <div className="flex gap-2 text-sm font-semibold text-secondary group-hover/item:text-secondary_hover">
                    {Icon && <Icon className="size-5 text-fg-quaternary group-hover/item:text-fg-quaternary_hover" />} {label}
                </div>

            </div>
        </button>
    );
};

export const NavAccountCard = ({
    popoverPlacement,
    selectedId,
    onSelect,
    items = [],
    acciones,
    avatarRounded,
}: {
    /**
     * Dónde se abre el menú respecto de la tarjeta.
     * @default "right bottom" desde el breakpoint `lg`, "top right" por debajo
     */
    popoverPlacement?: AriaPlacement;
    /** `id` de la cuenta que muestra la tarjeta. Si no se da (o no coincide), se usa la primera de `items`. Sin cuentas, no se dibuja nada. */
    selectedId?: string;
    /** Se llama con el `id` de la cuenta elegida en el menú. La tarjeta también recuerda la elección si no controlas `selectedId`. */
    onSelect?: (id: string) => void;
    /** Cuentas disponibles. No hay cuentas por defecto. */
    items?: NavAccountType[];
    /** Acciones opcionales al pie del menú. */
    acciones?: NavAccountAction[];
    /** Si el avatar es círculo. Pasa `false` para un cuadrado redondeado. */
    avatarRounded?: boolean;
}) => {
    const triggerRef = useRef<HTMLDivElement>(null);
    const isDesktop = useBreakpoint("lg");
    const [interno, setInterno] = useState<string | undefined>(undefined);

    const actualId = selectedId ?? interno;
    const selectedAccount = items.find((account) => account.id === actualId) ?? items[0];

    if (!selectedAccount) {
        return null;
    }

    const elegir = (id: string) => {
        setInterno(id);
        onSelect?.(id);
    };

    return (
        <div ref={triggerRef} className="relative flex items-center gap-3 rounded-xl p-3 ring-1 ring-secondary ring-inset">
            <AvatarLabelGroup
                size="md"
                initials={selectedAccount.iniciales}
                title={selectedAccount.nombre}
                subtitle={selectedAccount.detalle}
                status={selectedAccount.estado}
                rounded={avatarRounded}
            />

            <AriaDialogTrigger>
                <AriaButton aria-label="Menú de la cuenta" className="absolute top-2 right-2 flex cursor-pointer items-center justify-center rounded-md p-1.5 text-fg-quaternary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 pressed:bg-primary_hover pressed:text-fg-quaternary_hover">
                    <ChevronSelectorVertical className="size-4 shrink-0 stroke-[2.25px]" />
                </AriaButton>
                <AriaPopover
                    placement={popoverPlacement ?? (isDesktop ? "right bottom" : "top right")}
                    triggerRef={triggerRef}
                    offset={8}
                    className={({ isEntering, isExiting }) =>
                        cx(
                            "origin-(--trigger-anchor-point) will-change-transform",
                            isEntering &&
                                "duration-150 ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5",
                            isExiting &&
                                "duration-100 ease-in animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5",
                        )
                    }
                >
                    <NavAccountMenu items={items} selectedId={selectedAccount.id} onSelect={elegir} acciones={acciones} />
                </AriaPopover>
            </AriaDialogTrigger>
        </div>
    );
};
