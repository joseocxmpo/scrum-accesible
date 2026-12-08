/*
 * Datos de ejemplo inventados para las stories de tablas (no son personas reales ni contenido de la tesis).
 * La forma imita team-members.json de Untitled UI React (MIT, commit bff7606f3ce705f0ba5984f383f11f865024e1f7).
 */
export interface MiembroEjemplo {
  id: string
  nombre: string
  usuario: string
  estado: 'activo' | 'inactivo'
  rol: string
  correo: string
  equipos: { nombre: string; color: 'purple' | 'brand' | 'indigo' | 'success' | 'warning' | 'gray' }[]
}

export const miembros: MiembroEjemplo[] = [
  { id: 'ana', nombre: 'Ana Torres', usuario: '@ana', estado: 'activo', rol: 'Product Owner', correo: 'ana@ejemplo.test', equipos: [{ nombre: 'Producto', color: 'purple' }, { nombre: 'Negocio', color: 'brand' }] },
  { id: 'mateo', nombre: 'Mateo Vargas', usuario: '@mateo', estado: 'activo', rol: 'Desarrollo', correo: 'mateo@ejemplo.test', equipos: [{ nombre: 'Desarrollo', color: 'indigo' }, { nombre: 'Calidad', color: 'success' }, { nombre: 'Soporte', color: 'warning' }, { nombre: 'Datos', color: 'gray' }] },
  { id: 'lucia', nombre: 'Lucía Soto', usuario: '@lucia', estado: 'inactivo', rol: 'Scrum Master', correo: 'lucia@ejemplo.test', equipos: [{ nombre: 'Facilitación', color: 'success' }] },
  { id: 'diego', nombre: 'Diego Rojas', usuario: '@diego', estado: 'activo', rol: 'Diseño de interfaz', correo: 'diego@ejemplo.test', equipos: [{ nombre: 'Diseño', color: 'purple' }] },
  { id: 'valeria', nombre: 'Valeria Núñez', usuario: '@valeria', estado: 'activo', rol: 'Desarrollo', correo: 'valeria@ejemplo.test', equipos: [{ nombre: 'Desarrollo', color: 'indigo' }, { nombre: 'Calidad', color: 'success' }] },
]
