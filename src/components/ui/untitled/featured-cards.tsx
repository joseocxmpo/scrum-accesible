/*
 * Origen: https://github.com/untitleduico/react (components/application/app-navigation/base-components/featured-cards.demo.tsx), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: renombrado de featured-cards.demo a featured-cards (en el repo de Untitled vive como demo de las tarjetas); rutas de importación; clases puente. Textos de ejemplo en español.
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 * Puente shadcn: bg-primary, bg-secondary y text-primary se escriben como bg-(color:--color-bg-primary), etc.,
 *   porque src/index.css los redirige a shadcn mientras convivan (quitar al terminar la Fase 6).
 */
"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/untitled/button";
import { CloseButton } from "@/components/ui/untitled/close-button";
import { ProgressBarCircle } from "@/components/ui/untitled/progress-circles";
import { ProgressBar } from "@/components/ui/untitled/progress-indicators";
import { cx } from "@/lib/cx";

interface FeaturedCardCommonProps {
    title: string;
    description: ReactNode;
    confirmLabel: string;
    className?: string;
    onDismiss: () => void;
    onConfirm: () => void;
}

export const FeaturedCardProgressBar = ({
    title,
    description,
    confirmLabel,
    progress,
    className,
    onDismiss,
    onConfirm,
}: FeaturedCardCommonProps & {
    progress: number;
}) => {
    return (
        <div className={cx("relative flex flex-col rounded-xl bg-(color:--color-bg-secondary) p-4", className)}>
            <p className="text-sm font-semibold text-(color:--color-text-primary)">{title}</p>
            <p className="mt-1 text-sm text-tertiary">{description}</p>

            <div className="absolute top-1 right-1">
                <CloseButton onClick={onDismiss} size="sm" />
            </div>

            <div className="mt-4 flex">
                <ProgressBar value={progress} />
            </div>

            <div className="mt-4 flex gap-3">
                <Button onClick={onDismiss} color="link-gray" size="sm">
                    Descartar
                </Button>
                <Button onClick={onConfirm} color="link-color" size="sm">
                    {confirmLabel}
                </Button>
            </div>
        </div>
    );
};

export const FeaturedCardProgressCircle = ({
    title,
    description,
    confirmLabel,
    progress,
    className,
    onDismiss,
    onConfirm,
}: FeaturedCardCommonProps & {
    progress: number;
}) => {
    return (
        <div className={cx("relative flex flex-col rounded-xl bg-(color:--color-bg-secondary) p-4", className)}>
            <div className="w-16">
                <ProgressBarCircle value={progress} size="xxs" />
            </div>

            <div className="absolute top-1 right-1">
                <CloseButton onClick={onDismiss} size="sm" />
            </div>
            <div className="mt-3">
                <p className="text-sm font-semibold text-(color:--color-text-primary)">{title}</p>
                <p className="mt-1 text-sm text-tertiary">{description}</p>
            </div>
            <div className="mt-4 flex gap-3">
                <Button onClick={onDismiss} color="link-gray" size="sm">
                    Descartar
                </Button>
                <Button onClick={onConfirm} color="link-color" size="sm">
                    {confirmLabel}
                </Button>
            </div>
        </div>
    );
};
