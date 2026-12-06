import type { Rol } from "@/data/practicas"

/** Persona simulada: datos inventados, nada se guarda. */
export interface Persona {
  nombre: string
  rol: Rol
}

export type Vista = "s4" | "s3" | "marco" | "agentes" | "reglas"
export type Filtro = "todo" | "rol" | "pendiente"
