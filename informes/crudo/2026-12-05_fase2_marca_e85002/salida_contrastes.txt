# Contrastes medidos (WCAG 2.x) en el sitio construido

Valores resueltos por el navegador (Chrome de puppeteer) desde theme.css e index.css del commit evaluado. Minimos: 4.5 texto, 3 componentes y foco. `ref` = par de referencia sin minimo propio. `BAJO` = no llega al minimo.

| Tema | Par | Primer plano | Fondo | Contraste | Minimo | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| claro | Texto primary_on-brand sobre boton primario Untitled (bg-brand-solid) | #FFFFFF | #C44300 | 5.06 | 4.5 | OK |
| claro | Texto primary_on-brand sobre hover del boton (bg-brand-solid_hover) | #FFFFFF | #902E00 | 8.15 | 4.5 | OK |
| claro | text-secondary_on-brand sobre boton (brand-solid) | #FEF9F7 | #C44300 | 4.85 | 4.5 | OK |
| claro | text-secondary_on-brand sobre hover (brand-solid_hover) | #FEF9F7 | #902E00 | 7.80 | 4.5 | OK |
| claro | text-tertiary_on-brand sobre boton (brand-solid) | #FFF1ED | #C44300 | 4.59 | 4.5 | OK |
| claro | text-tertiary_on-brand sobre hover (brand-solid_hover) | #FFF1ED | #902E00 | 7.40 | 4.5 | OK |
| claro | text-quaternary_on-brand sobre boton (brand-solid) | #FFF1ED | #C44300 | 4.59 | 4.5 | OK |
| claro | text-quaternary_on-brand sobre hover (brand-solid_hover) | #FFF1ED | #902E00 | 7.40 | 4.5 | OK |
| claro | Icono icon-fg-brand_on-brand sobre boton (brand-solid) | #FBCBBA | #C44300 | 3.46 | 3 | OK (token no emitido en el build: resuelto desde theme.css) |
| claro | Icono icon-fg-brand_on-brand sobre hover (brand-solid_hover) | #FBCBBA | #902E00 | 5.57 | 3 | OK (token no emitido en el build: resuelto desde theme.css) |
| claro | Texto de marca secundario (text-brand-secondary) sobre bg-primary | #C44300 | #FFFFFF | 5.06 | 4.5 | OK |
| claro | Texto de marca terciario (text-brand-tertiary) sobre bg-primary | #C44300 | #FFFFFF | 5.06 | 4.5 | OK |
| claro | Texto de marca secundario sobre bg-secondary | #C44300 | #FAFAFA | 4.85 | 4.5 | OK |
| claro | Texto de marca secundario sobre bg-tertiary | #C44300 | #F5F5F5 | 4.64 | 4.5 | OK |
| claro | Texto de marca secundario sobre bg-brand-primary | #C44300 | #FFF1ED | 4.59 | 4.5 | OK |
| claro | Texto de marca secundario sobre bg-brand-secondary | #C44300 | #FFF1ED | 4.59 | 4.5 | OK |
| claro | Texto de marca secundario hover sobre bg-primary | #902E00 | #FFFFFF | 8.15 | 4.5 | OK |
| claro | Texto de marca primario (text-brand-primary) sobre bg-primary | #6B2001 | #FFFFFF | 11.46 | 4.5 | OK |
| claro | Texto de marca terciario_alt sobre bg-primary | #C44300 | #FFFFFF | 5.06 | 4.5 | OK |
| claro | Borde de marca (border-brand) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Borde de marca_alt (border-brand_alt) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Icono de marca (fg-brand-primary) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Icono de marca (fg-brand-secondary) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Icono de marca (fg-brand-primary) sobre bg-brand-primary | #E85002 | #FFF1ED | 3.42 | 3 | OK |
| claro | Icono de marca (fg-brand-primary) sobre bg-tertiary | #E85002 | #F5F5F5 | 3.45 | 3 | OK |
| claro | Icono de marca_alt (fg-brand-primary_alt) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK (token no emitido en el build: resuelto desde theme.css) |
| claro | Icono de marca hover (fg-brand-secondary_hover) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK (token no emitido en el build: resuelto desde theme.css) |
| claro | Icono de marca (fg-brand-primary) sobre boton brand-solid | #E85002 | #C44300 | 1.34 | 3 | BAJO |
| claro | Anillo de foco Untitled (focus-ring) sobre bg-primary | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Anillo de foco Untitled (focus-ring) sobre boton brand-solid | #E85002 | #C44300 | 1.34 | 3 | BAJO |
| claro | Anillo de foco shadcn (--ring) sobre --background | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Anillo de foco shadcn (--ring) sobre --card | #E85002 | #FFFFFF | 3.76 | 3 | OK |
| claro | Anillo de foco shadcn (--ring) sobre boton shadcn (--primary) | #E85002 | #C44300 | 1.34 | 3 | BAJO |
| claro | Texto de boton shadcn (--primary-foreground) sobre --primary | #FAFAFA | #C44300 | 4.85 | 4.5 | OK |
| claro | Texto shadcn de marca (--primary) sobre --background | #C44300 | #FFFFFF | 5.06 | 4.5 | OK |
| claro | Texto shadcn de marca (--primary) sobre --card | #C44300 | #FFFFFF | 5.06 | 4.5 | OK |
| claro | Texto shadcn de marca (--primary) sobre --muted | #C44300 | #F5F5F5 | 4.64 | 4.5 | OK |
| claro | Contorno de foco real del sitio (index.css, --foreground) sobre --background | #0A0A0A | #FFFFFF | 19.80 | 3 | OK |
| claro | Contorno de foco real del sitio (--foreground) sobre boton shadcn (--primary) | #0A0A0A | #C44300 | 3.91 | 3 | OK |
| claro | Contorno de foco real del sitio (--foreground) sobre boton Untitled (brand-solid) | #0A0A0A | #C44300 | 3.91 | 3 | OK |
| claro | Texto primary_on-brand sobre bg-brand-section | #FFFFFF | #902E00 | 8.15 | 4.5 | OK |
| claro | Texto secondary_on-brand sobre bg-brand-section | #FEF9F7 | #902E00 | 7.80 | 4.5 | OK |
| claro | Texto primary_on-brand sobre bg-brand-section_subtle | #FFFFFF | #C44300 | 5.06 | 4.5 | OK |
| claro | Insignia utility-brand-700 sobre utility-brand-50 | #C44300 | #FFF1ED | 4.59 | 4.5 | OK (token no emitido en el build: resuelto desde theme.css) |
| claro | Insignia utility-brand-600 sobre utility-brand-50 | #E85002 | #FFF1ED | 3.42 | 4.5 | BAJO (token no emitido en el build: resuelto desde theme.css) |
| claro | Insignia utility-brand-700 sobre bg-primary | #C44300 | #FFFFFF | 5.06 | 4.5 | OK (token no emitido en el build: resuelto desde theme.css) |
| claro | Referencia: bg-primary de Untitled vs --background de shadcn (misma superficie?) | #FFFFFF | #FFFFFF | 1.00 | - | ref |
| claro | Informativo (neutro, no marca): border-primary de Untitled sobre bg-primary | #D4D4D4 | #FFFFFF | 1.48 | 3 | BAJO |
| claro | Informativo (neutro, no marca): --input de shadcn sobre --background | #E5E5E5 | #FFFFFF | 1.26 | 3 | BAJO |
| claro | Informativo (neutro, no marca): --border de shadcn sobre --background | #E5E5E5 | #FFFFFF | 1.26 | 3 | BAJO |
| claro | Referencia: brand-500 sobre blanco | #ED622D | #FFFFFF | 3.29 | - | ref |
| claro | Referencia: brand-500 sobre neutral-950 (fondo oscuro real, --background) | #ED622D | #0A0A0A | 6.02 | - | ref |
| claro | Referencia: brand-500 sobre rgb(12 14 18) (valor citado en theme.css) | #ED622D | #0C0E12 | 5.87 | - | ref |
| claro | Referencia: brand-600 sobre blanco | #E85002 | #FFFFFF | 3.76 | - | ref |
| claro | Referencia: brand-600 sobre neutral-950 (fondo oscuro real, --background) | #E85002 | #0A0A0A | 5.26 | - | ref |
| claro | Referencia: brand-600 sobre rgb(12 14 18) (valor citado en theme.css) | #E85002 | #0C0E12 | 5.13 | - | ref |
| claro | Referencia: brand-700 sobre blanco | #C44300 | #FFFFFF | 5.06 | - | ref |
| claro | Referencia: brand-700 sobre neutral-950 (fondo oscuro real, --background) | #C44300 | #0A0A0A | 3.91 | - | ref |
| claro | Referencia: brand-700 sobre rgb(12 14 18) (valor citado en theme.css) | #C44300 | #0C0E12 | 3.82 | - | ref |
| claro | Referencia: brand-800 sobre blanco | #902E00 | #FFFFFF | 8.15 | - | ref |
| claro | Referencia: brand-800 sobre neutral-950 (fondo oscuro real, --background) | #902E00 | #0A0A0A | 2.43 | - | ref |
| claro | Referencia: brand-800 sobre rgb(12 14 18) (valor citado en theme.css) | #902E00 | #0C0E12 | 2.37 | - | ref |
| claro | Referencia: brand-900 sobre blanco | #6B2001 | #FFFFFF | 11.46 | - | ref |
| claro | Referencia: brand-900 sobre neutral-950 (fondo oscuro real, --background) | #6B2001 | #0A0A0A | 1.73 | - | ref |
| claro | Referencia: brand-900 sobre rgb(12 14 18) (valor citado en theme.css) | #6B2001 | #0C0E12 | 1.69 | - | ref |
| claro | Referencia: brand-700 sobre brand-50 | #C44300 | #FFF1ED | 4.59 | - | ref |
| claro | Referencia: brand-600 sobre brand-50 | #E85002 | #FFF1ED | 3.42 | - | ref |
| claro | Referencia: brand-600 sobre neutral-100 | #E85002 | #F5F5F5 | 3.45 | - | ref |
| claro | Referencia: brand-25 sobre brand-700 | #FEF9F7 | #C44300 | 4.85 | - | ref |
| claro | Referencia: brand-50 sobre brand-700 | #FFF1ED | #C44300 | 4.59 | - | ref |
| claro | Referencia: brand-200 sobre brand-700 | #FBCBBA | #C44300 | 3.46 | - | ref |
| claro | Texto de marca terciario sobre bg-secondary | #C44300 | #FAFAFA | 4.85 | 4.5 | OK |
| claro | Texto de marca terciario sobre bg-tertiary | #C44300 | #F5F5F5 | 4.64 | 4.5 | OK |
| claro | Texto de marca terciario sobre bg-brand-primary | #C44300 | #FFF1ED | 4.59 | 4.5 | OK |
| claro | Texto de marca terciario sobre bg-brand-secondary | #C44300 | #FFF1ED | 4.59 | 4.5 | OK |
| claro | Texto de marca secundario hover sobre bg-secondary | #902E00 | #FAFAFA | 7.81 | 4.5 | OK |
| claro | Texto de marca secundario hover sobre bg-tertiary | #902E00 | #F5F5F5 | 7.48 | 4.5 | OK |
| claro | Texto de marca secundario hover sobre bg-brand-primary | #902E00 | #FFF1ED | 7.40 | 4.5 | OK |
| claro | Texto de marca secundario hover sobre bg-brand-secondary | #902E00 | #FFF1ED | 7.40 | 4.5 | OK |
| claro | Texto de marca primario sobre bg-brand-primary | #6B2001 | #FFF1ED | 10.40 | 4.5 | OK |
| claro | Texto de marca primario sobre bg-brand-secondary | #6B2001 | #FFF1ED | 10.40 | 4.5 | OK |
| claro | Icono de marca (fg-brand-primary) sobre bg-brand-secondary | #E85002 | #FFF1ED | 3.42 | 3 | OK |
| claro | Icono de marca (fg-brand-primary) sobre bg-secondary | #E85002 | #FAFAFA | 3.61 | 3 | OK |
| claro | Borde de marca sobre bg-secondary | #E85002 | #FAFAFA | 3.61 | 3 | OK |
| claro | Anillo de foco Untitled sobre bg-brand-primary | #E85002 | #FFF1ED | 3.42 | 3 | OK |
| claro | Referencia: bg-brand-secondary resuelto vs brand-50 | #FFF1ED | #FFF1ED | 1.00 | - | ref |
| oscuro | Texto primary_on-brand sobre boton primario Untitled (bg-brand-solid) | #FAFAFA | #C44300 | 4.85 | 4.5 | OK |
| oscuro | Texto primary_on-brand sobre hover del boton (bg-brand-solid_hover) | #FAFAFA | #902E00 | 7.81 | 4.5 | OK |
| oscuro | text-secondary_on-brand sobre boton (brand-solid) | #F5F5F5 | #C44300 | 4.64 | 4.5 | OK |
| oscuro | text-secondary_on-brand sobre hover (brand-solid_hover) | #F5F5F5 | #902E00 | 7.48 | 4.5 | OK |
| oscuro | text-tertiary_on-brand sobre boton (brand-solid) | #F5F5F5 | #C44300 | 4.64 | 4.5 | OK |
| oscuro | text-tertiary_on-brand sobre hover (brand-solid_hover) | #F5F5F5 | #902E00 | 7.48 | 4.5 | OK |
| oscuro | text-quaternary_on-brand sobre boton (brand-solid) | #F5F5F5 | #C44300 | 4.64 | 4.5 | OK |
| oscuro | text-quaternary_on-brand sobre hover (brand-solid_hover) | #F5F5F5 | #902E00 | 7.48 | 4.5 | OK |
| oscuro | Icono icon-fg-brand_on-brand sobre boton (brand-solid) | #D4D4D4 | #C44300 | 3.41 | 3 | OK |
| oscuro | Icono icon-fg-brand_on-brand sobre hover (brand-solid_hover) | #D4D4D4 | #902E00 | 5.50 | 3 | OK |
| oscuro | Texto de marca secundario (text-brand-secondary) sobre bg-primary | #F48761 | #0A0A0A | 8.00 | 4.5 | OK |
| oscuro | Texto de marca terciario (text-brand-tertiary) sobre bg-primary | #F48761 | #0A0A0A | 8.00 | 4.5 | OK |
| oscuro | Texto de marca secundario sobre bg-secondary | #F48761 | #171717 | 7.24 | 4.5 | OK |
| oscuro | Texto de marca secundario sobre bg-tertiary | #F48761 | #262626 | 6.11 | 4.5 | OK |
| oscuro | Texto de marca secundario sobre bg-brand-primary | #F48761 | #3A0D00 | 6.86 | 4.5 | OK |
| oscuro | Texto de marca secundario sobre bg-brand-secondary | #F48761 | #6B2001 | 4.63 | 4.5 | OK |
| oscuro | Texto de marca secundario hover sobre bg-primary | #F9AB90 | #0A0A0A | 10.61 | 4.5 | OK |
| oscuro | Texto de marca primario (text-brand-primary) sobre bg-primary | #FAFAFA | #0A0A0A | 18.97 | 4.5 | OK |
| oscuro | Texto de marca terciario_alt sobre bg-primary | #FAFAFA | #0A0A0A | 18.97 | 4.5 | OK |
| oscuro | Borde de marca (border-brand) sobre bg-primary | #E85002 | #0A0A0A | 5.26 | 3 | OK |
| oscuro | Borde de marca_alt (border-brand_alt) sobre bg-primary | #404040 | #0A0A0A | 1.91 | 3 | BAJO |
| oscuro | Icono de marca (fg-brand-primary) sobre bg-primary | #E85002 | #0A0A0A | 5.26 | 3 | OK |
| oscuro | Icono de marca (fg-brand-secondary) sobre bg-primary | #E85002 | #0A0A0A | 5.26 | 3 | OK |
| oscuro | Icono de marca (fg-brand-primary) sobre bg-brand-primary | #E85002 | #3A0D00 | 4.51 | 3 | OK |
| oscuro | Icono de marca (fg-brand-primary) sobre bg-tertiary | #E85002 | #262626 | 4.02 | 3 | OK |
| oscuro | Icono de marca_alt (fg-brand-primary_alt) sobre bg-primary | #D4D4D4 | #0A0A0A | 13.36 | 3 | OK |
| oscuro | Icono de marca hover (fg-brand-secondary_hover) sobre bg-primary | #737373 | #0A0A0A | 4.18 | 3 | OK |
| oscuro | Icono de marca (fg-brand-primary) sobre boton brand-solid | #E85002 | #C44300 | 1.34 | 3 | BAJO |
| oscuro | Anillo de foco Untitled (focus-ring) sobre bg-primary | #E85002 | #0A0A0A | 5.26 | 3 | OK |
| oscuro | Anillo de foco Untitled (focus-ring) sobre boton brand-solid | #E85002 | #C44300 | 1.34 | 3 | BAJO |
| oscuro | Anillo de foco shadcn (--ring) sobre --background | #E85002 | #0A0A0A | 5.26 | 3 | OK |
| oscuro | Anillo de foco shadcn (--ring) sobre --card | #E85002 | #171717 | 4.76 | 3 | OK |
| oscuro | Anillo de foco shadcn (--ring) sobre boton shadcn (--primary) | #E85002 | #E85002 | 1.00 | 3 | BAJO |
| oscuro | Texto de boton shadcn (--primary-foreground) sobre --primary | #0A0A0A | #E85002 | 5.26 | 4.5 | OK |
| oscuro | Texto shadcn de marca (--primary) sobre --background | #E85002 | #0A0A0A | 5.26 | 4.5 | OK |
| oscuro | Texto shadcn de marca (--primary) sobre --card | #E85002 | #171717 | 4.76 | 4.5 | OK |
| oscuro | Texto shadcn de marca (--primary) sobre --muted | #E85002 | #262626 | 4.02 | 4.5 | BAJO |
| oscuro | Contorno de foco real del sitio (index.css, --foreground) sobre --background | #FAFAFA | #0A0A0A | 18.97 | 3 | OK |
| oscuro | Contorno de foco real del sitio (--foreground) sobre boton shadcn (--primary) | #FAFAFA | #E85002 | 3.61 | 3 | OK |
| oscuro | Contorno de foco real del sitio (--foreground) sobre boton Untitled (brand-solid) | #FAFAFA | #C44300 | 4.85 | 3 | OK |
| oscuro | Texto primary_on-brand sobre bg-brand-section | #FAFAFA | #171717 | 17.18 | 4.5 | OK |
| oscuro | Texto secondary_on-brand sobre bg-brand-section | #F5F5F5 | #171717 | 16.44 | 4.5 | OK |
| oscuro | Texto primary_on-brand sobre bg-brand-section_subtle | #FAFAFA | #0A0A0A | 18.97 | 4.5 | OK |
| oscuro | Insignia utility-brand-700 sobre utility-brand-50 | #F9AB90 | #3A0D00 | 9.10 | 4.5 | OK |
| oscuro | Insignia utility-brand-600 sobre utility-brand-50 | #F48761 | #3A0D00 | 6.86 | 4.5 | OK |
| oscuro | Insignia utility-brand-700 sobre bg-primary | #F9AB90 | #0A0A0A | 10.61 | 4.5 | OK |
| oscuro | Referencia: bg-primary de Untitled vs --background de shadcn (misma superficie?) | #0A0A0A | #0A0A0A | 1.00 | - | ref |
| oscuro | Informativo (neutro, no marca): border-primary de Untitled sobre bg-primary | #404040 | #0A0A0A | 1.91 | 3 | BAJO |
| oscuro | Informativo (neutro, no marca): --input de shadcn sobre --background | #2F2F2F | #0A0A0A | 1.48 | 3 | BAJO |
| oscuro | Informativo (neutro, no marca): --border de shadcn sobre --background | #222323 | #0A0A0A | 1.26 | 3 | BAJO |
| oscuro | Referencia: brand-500 sobre blanco | #ED622D | #FFFFFF | 3.29 | - | ref |
| oscuro | Referencia: brand-500 sobre neutral-950 (fondo oscuro real, --background) | #ED622D | #0A0A0A | 6.02 | - | ref |
| oscuro | Referencia: brand-500 sobre rgb(12 14 18) (valor citado en theme.css) | #ED622D | #0C0E12 | 5.87 | - | ref |
| oscuro | Referencia: brand-600 sobre blanco | #E85002 | #FFFFFF | 3.76 | - | ref |
| oscuro | Referencia: brand-600 sobre neutral-950 (fondo oscuro real, --background) | #E85002 | #0A0A0A | 5.26 | - | ref |
| oscuro | Referencia: brand-600 sobre rgb(12 14 18) (valor citado en theme.css) | #E85002 | #0C0E12 | 5.13 | - | ref |
| oscuro | Referencia: brand-700 sobre blanco | #C44300 | #FFFFFF | 5.06 | - | ref |
| oscuro | Referencia: brand-700 sobre neutral-950 (fondo oscuro real, --background) | #C44300 | #0A0A0A | 3.91 | - | ref |
| oscuro | Referencia: brand-700 sobre rgb(12 14 18) (valor citado en theme.css) | #C44300 | #0C0E12 | 3.82 | - | ref |
| oscuro | Referencia: brand-800 sobre blanco | #902E00 | #FFFFFF | 8.15 | - | ref |
| oscuro | Referencia: brand-800 sobre neutral-950 (fondo oscuro real, --background) | #902E00 | #0A0A0A | 2.43 | - | ref |
| oscuro | Referencia: brand-800 sobre rgb(12 14 18) (valor citado en theme.css) | #902E00 | #0C0E12 | 2.37 | - | ref |
| oscuro | Referencia: brand-900 sobre blanco | #6B2001 | #FFFFFF | 11.46 | - | ref |
| oscuro | Referencia: brand-900 sobre neutral-950 (fondo oscuro real, --background) | #6B2001 | #0A0A0A | 1.73 | - | ref |
| oscuro | Referencia: brand-900 sobre rgb(12 14 18) (valor citado en theme.css) | #6B2001 | #0C0E12 | 1.69 | - | ref |
| oscuro | Referencia: brand-600 sobre neutral-900 (superficie) | #E85002 | #171717 | 4.76 | - | ref |
| oscuro | Referencia: brand-500 sobre neutral-950 | #ED622D | #0A0A0A | 6.02 | - | ref |
| oscuro | Referencia: neutral-100 sobre brand-700 | #F5F5F5 | #C44300 | 4.64 | - | ref |
| oscuro | Referencia: neutral-300 sobre brand-700 | #D4D4D4 | #C44300 | 3.41 | - | ref |
| oscuro | Referencia: neutral-50 sobre brand-700 | #FAFAFA | #C44300 | 4.85 | - | ref |
| oscuro | Texto de marca terciario sobre bg-secondary | #F48761 | #171717 | 7.24 | 4.5 | OK |
| oscuro | Texto de marca terciario sobre bg-tertiary | #F48761 | #262626 | 6.11 | 4.5 | OK |
| oscuro | Texto de marca terciario sobre bg-brand-primary | #F48761 | #3A0D00 | 6.86 | 4.5 | OK |
| oscuro | Texto de marca terciario sobre bg-brand-secondary | #F48761 | #6B2001 | 4.63 | 4.5 | OK |
| oscuro | Texto de marca secundario hover sobre bg-secondary | #F9AB90 | #171717 | 9.61 | 4.5 | OK |
| oscuro | Texto de marca secundario hover sobre bg-tertiary | #F9AB90 | #262626 | 8.11 | 4.5 | OK |
| oscuro | Texto de marca secundario hover sobre bg-brand-primary | #F9AB90 | #3A0D00 | 9.10 | 4.5 | OK |
| oscuro | Texto de marca secundario hover sobre bg-brand-secondary | #F9AB90 | #6B2001 | 6.14 | 4.5 | OK |
| oscuro | Texto de marca primario sobre bg-brand-primary | #FAFAFA | #3A0D00 | 16.26 | 4.5 | OK |
| oscuro | Texto de marca primario sobre bg-brand-secondary | #FAFAFA | #6B2001 | 10.98 | 4.5 | OK |
| oscuro | Icono de marca (fg-brand-primary) sobre bg-brand-secondary | #E85002 | #6B2001 | 3.05 | 3 | OK |
| oscuro | Icono de marca (fg-brand-primary) sobre bg-secondary | #E85002 | #171717 | 4.76 | 3 | OK |
| oscuro | Borde de marca sobre bg-secondary | #E85002 | #171717 | 4.76 | 3 | OK |
| oscuro | Anillo de foco Untitled sobre bg-brand-primary | #E85002 | #3A0D00 | 4.51 | 3 | OK |
| oscuro | utility-brand-400 sobre brand-800 | #E85002 | #902E00 | 2.17 | - | ref |
| oscuro | utility-brand-500 sobre brand-800 | #ED622D | #902E00 | 2.48 | - | ref |
| oscuro | utility-brand-600 sobre brand-800 | #F48761 | #902E00 | 3.29 | - | ref |
| oscuro | Referencia: bg-brand-primary resuelto vs brand-950 | #3A0D00 | #3A0D00 | 1.00 | - | ref |
| oscuro | Referencia: bg-brand-secondary resuelto vs brand-900 | #6B2001 | #6B2001 | 1.00 | - | ref |
