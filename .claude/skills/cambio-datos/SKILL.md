---
name: cambio-datos
description: Pasos para cualquier cambio de base de datos, cuentas o permisos en Supabase, con aprobación de la autora antes de aplicarlo. Úsala en todo trabajo del back.
---

1. Explica el cambio en lenguaje claro: qué tablas, qué campos y qué rol
   puede ver o editar qué.
2. Crea la migración: `npx supabase migration new <nombre-descriptivo>`.
3. Escribe el SQL: tablas, RLS activado (`alter table ... enable row level
   security`) y una política por rol y operación.
4. Si hay datos de prueba, que sean inventados (sin nombres ni correos reales).
5. Si el front cambia, actualiza los tipos y src/lib/supabase.ts.
6. Pasa el cambio al revisor.
7. Entrega a la autora:
   - Resumen: qué cambia y qué riesgo tiene.
   - Comando para aplicarlo ella: `npx supabase db push`.
   - Cómo deshacerlo si sale mal (migración inversa propuesta).
