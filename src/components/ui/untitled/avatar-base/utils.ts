/*
 * Origen: https://github.com/untitleduico/react (components/base/avatar/utils.ts), licencia MIT,
 *   Copyright (c) 2025 Untitled UI. Commit bff7606f3ce705f0ba5984f383f11f865024e1f7.
 * Adaptación: solo rutas de importación (cx, utilidades y componentes hermanos de esta carpeta).
 * Tokens: los de src/styles/theme.css (marca naranja). Sin PRO.
 */
/**
 * Extracts the initials from a full name.
 *
 * @param name - The full name from which to extract initials.
 * @returns The initials of the provided name. If the name contains only one word,
 *          it returns the first character of that word. If the name contains two words,
 *          it returns the first character of each word.
 */
export const getInitials = (name: string) => {
    const [firstName = "", lastName] = name.split(" ");
    return firstName.charAt(0) + (lastName ? lastName.charAt(0) : "");
};
