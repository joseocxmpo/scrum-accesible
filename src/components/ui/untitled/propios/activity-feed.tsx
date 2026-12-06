/*
 * Pieza propia de Scrum Accesible, compuesta con componentes gratuitos de Untitled UI (MIT). No deriva de Untitled PRO.
 */
import type { FC, ReactNode } from "react";
import { Avatar } from "@/components/ui/untitled/avatar";
import { FeaturedIcon } from "@/components/ui/untitled/featured-icon";
import { cx } from "@/lib/cx";

export interface ActivityItem {
    id: string;
    /** Nombre de quien hizo la acción (se muestra en negrita). */
    actor: string;
    /** Avatar con iniciales o imagen. Si falta y hay `icon`, se usa un ícono destacado. */
    avatar?: { src?: string; initials?: string };
    /** Ícono para eventos del sistema (sin persona). */
    icon?: FC<{ className?: string }>;
    iconColor?: "brand" | "gray" | "error" | "warning" | "success";
    /** Acción, por ejemplo "movió". */
    action: ReactNode;
    /** Objeto de la acción (se muestra en negrita), por ejemplo "HU-12". */
    object?: ReactNode;
    /** Texto visible del tiempo, por ejemplo "hace 2 horas". */
    time: string;
    /** Fecha legible por máquinas (ISO) para el elemento <time>. */
    dateTime?: string;
    /** Contenido opcional: comentario, tarjeta o adjunto. */
    content?: ReactNode;
    /** Acciones opcionales (botones) bajo el evento. */
    actions?: ReactNode;
}

export interface ActivityFeedProps {
    items: ActivityItem[];
    /** `connected` dibuja una línea entre eventos; `dividers` los separa con una raya. */
    variant?: "connected" | "dividers";
    size?: "sm" | "md";
    /** Nombre accesible de la lista. */
    label?: string;
    className?: string;
}

const tamanos = {
    sm: { avatar: "sm", icon: "sm", texto: "text-sm", gap: "gap-3", espacio: "pb-5" },
    md: { avatar: "md", icon: "md", texto: "text-md", gap: "gap-4", espacio: "pb-6" },
} as const;

export const ActivityFeed = ({ items, variant = "connected", size = "md", label = "Actividad", className }: ActivityFeedProps) => {
    const t = tamanos[size];
    return (
        <ol aria-label={label} className={cx("m-0 flex list-none flex-col p-0", className)}>
            {items.map((item, i) => {
                const ultimo = i === items.length - 1;
                return (
                    <li
                        key={item.id}
                        className={cx(
                            "flex min-w-0",
                            t.gap,
                            variant === "connected" && !ultimo && t.espacio,
                            variant === "dividers" && "py-4 first:pt-0 last:pb-0",
                            variant === "dividers" && !ultimo && "border-b border-secondary",
                        )}
                    >
                        <div className="flex shrink-0 flex-col items-center">
                            {item.avatar ? (
                                <Avatar size={t.avatar} initials={item.avatar.initials} src={item.avatar.src} alt="" />
                            ) : (
                                <FeaturedIcon size={t.icon} color={item.iconColor ?? "gray"} theme="modern" icon={item.icon} />
                            )}
                            {variant === "connected" && !ultimo && <span aria-hidden="true" className="mt-1 w-px flex-1 bg-(color:--color-border-secondary)" />}
                        </div>
                        <div className="min-w-0 flex-1 pt-0.5">
                            <p className={cx("m-0 wrap-break-word text-(color:--color-text-tertiary)", t.texto)}>
                                <span className="font-semibold text-(color:--color-text-primary)">{item.actor}</span> {item.action}
                                {item.object ? <> <span className="font-semibold text-(color:--color-text-primary)">{item.object}</span></> : null}
                                <span aria-hidden="true"> · </span>
                                <time dateTime={item.dateTime} className="text-sm whitespace-nowrap text-(color:--color-text-tertiary)">
                                    {item.time}
                                </time>
                            </p>
                            {item.content && <div className="mt-3 min-w-0">{item.content}</div>}
                            {item.actions && <div className="mt-3 flex flex-wrap items-center gap-3">{item.actions}</div>}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
};
