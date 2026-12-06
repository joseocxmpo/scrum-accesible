// Mide contrastes (formula WCAG 2.x) con los valores reales que el navegador resuelve
// del sitio construido (tokens de theme.css e index.css, tema claro y oscuro).
// Uso: node medir_contrastes.mjs [base-url]   (requiere puppeteer; sitio en base-url)
import puppeteer from "puppeteer"
import fs from "node:fs"

const BASE = process.argv[2] ?? "http://localhost:4174"
const browser = await puppeteer.launch()
const page = await browser.newPage()
await page.goto(`${BASE}/?tema=claro`, { waitUntil: "networkidle0" })

async function resolver(tema, exprs) {
  return page.evaluate(
    (tema, exprs) => {
      const root = document.documentElement
      const tenia = root.classList.contains("dark")
      root.classList.toggle("dark", tema === "oscuro")
      const c = document.createElement("canvas")
      c.width = c.height = 1
      const ctx = c.getContext("2d", { willReadFrequently: true })
      const out = {}
      const rs = getComputedStyle(root)
      for (const e of exprs) {
        const m = /^var\((--[\w-]+)\)$/.exec(e)
        const noEmitido = m ? rs.getPropertyValue(m[1]).trim() === "" : false
        const el = document.createElement("div")
        el.style.color = e
        document.body.appendChild(el)
        const cs = getComputedStyle(el).color
        document.body.removeChild(el)
        ctx.clearRect(0, 0, 1, 1)
        ctx.fillStyle = "#000"
        ctx.fillStyle = cs
        ctx.fillRect(0, 0, 1, 1)
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
        out[e] = { r, g, b, a: a / 255, css: cs, noEmitido }
      }
      root.classList.toggle("dark", tenia)
      return out
    },
    tema,
    exprs,
  )
}
const lum = ({ r, g, b }) => {
  const f = (v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const cr = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const hex = ({ r, g, b }) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()

const v = (n) => `var(--${n})`
const T = 4.5 // texto
const C = 3 // componentes, foco, texto grande
const pares = []
const add = (tema, desc, fg, bg, min) => pares.push({ tema, desc, fg, bg, min })

for (const tema of ["claro", "oscuro"]) {
  add(tema, "Texto primary_on-brand sobre boton primario Untitled (bg-brand-solid)", v("color-text-primary_on-brand"), v("color-bg-brand-solid"), T)
  add(tema, "Texto primary_on-brand sobre hover del boton (bg-brand-solid_hover)", v("color-text-primary_on-brand"), v("color-bg-brand-solid_hover"), T)
  for (const n of ["secondary", "tertiary", "quaternary"]) {
    add(tema, `text-${n}_on-brand sobre boton (brand-solid)`, v(`color-text-${n}_on-brand`), v("color-bg-brand-solid"), T)
    add(tema, `text-${n}_on-brand sobre hover (brand-solid_hover)`, v(`color-text-${n}_on-brand`), v("color-bg-brand-solid_hover"), T)
  }
  add(tema, "Icono icon-fg-brand_on-brand sobre boton (brand-solid)", v("color-icon-fg-brand_on-brand"), v("color-bg-brand-solid"), C)
  add(tema, "Icono icon-fg-brand_on-brand sobre hover (brand-solid_hover)", v("color-icon-fg-brand_on-brand"), v("color-bg-brand-solid_hover"), C)
  add(tema, "Texto de marca secundario (text-brand-secondary) sobre bg-primary", v("color-text-brand-secondary"), v("color-bg-primary"), T)
  add(tema, "Texto de marca terciario (text-brand-tertiary) sobre bg-primary", v("color-text-brand-tertiary"), v("color-bg-primary"), T)
  add(tema, "Texto de marca secundario sobre bg-secondary", v("color-text-brand-secondary"), v("color-bg-secondary"), T)
  add(tema, "Texto de marca secundario sobre bg-tertiary", v("color-text-brand-secondary"), v("color-bg-tertiary"), T)
  add(tema, "Texto de marca secundario sobre bg-brand-primary", v("color-text-brand-secondary"), v("color-bg-brand-primary"), T)
  add(tema, "Texto de marca secundario sobre bg-brand-secondary", v("color-text-brand-secondary"), v("color-bg-brand-secondary"), T)
  add(tema, "Texto de marca secundario hover sobre bg-primary", v("color-text-brand-secondary_hover"), v("color-bg-primary"), T)
  add(tema, "Texto de marca primario (text-brand-primary) sobre bg-primary", v("color-text-brand-primary"), v("color-bg-primary"), T)
  add(tema, "Texto de marca terciario_alt sobre bg-primary", v("color-text-brand-tertiary_alt"), v("color-bg-primary"), T)
  add(tema, "Borde de marca (border-brand) sobre bg-primary", v("color-border-brand"), v("color-bg-primary"), C)
  add(tema, "Borde de marca_alt (border-brand_alt) sobre bg-primary", v("color-border-brand_alt"), v("color-bg-primary"), C)
  add(tema, "Icono de marca (fg-brand-primary) sobre bg-primary", v("color-fg-brand-primary"), v("color-bg-primary"), C)
  add(tema, "Icono de marca (fg-brand-secondary) sobre bg-primary", v("color-fg-brand-secondary"), v("color-bg-primary"), C)
  add(tema, "Icono de marca (fg-brand-primary) sobre bg-brand-primary", v("color-fg-brand-primary"), v("color-bg-brand-primary"), C)
  add(tema, "Icono de marca (fg-brand-primary) sobre bg-tertiary", v("color-fg-brand-primary"), v("color-bg-tertiary"), C)
  add(tema, "Icono de marca_alt (fg-brand-primary_alt) sobre bg-primary", v("color-fg-brand-primary_alt"), v("color-bg-primary"), C)
  add(tema, "Icono de marca hover (fg-brand-secondary_hover) sobre bg-primary", v("color-fg-brand-secondary_hover"), v("color-bg-primary"), C)
  add(tema, "Icono de marca (fg-brand-primary) sobre boton brand-solid", v("color-fg-brand-primary"), v("color-bg-brand-solid"), C)
  add(tema, "Anillo de foco Untitled (focus-ring) sobre bg-primary", v("color-focus-ring"), v("color-bg-primary"), C)
  add(tema, "Anillo de foco Untitled (focus-ring) sobre boton brand-solid", v("color-focus-ring"), v("color-bg-brand-solid"), C)
  add(tema, "Anillo de foco shadcn (--ring) sobre --background", v("ring"), v("background"), C)
  add(tema, "Anillo de foco shadcn (--ring) sobre --card", v("ring"), v("card"), C)
  add(tema, "Anillo de foco shadcn (--ring) sobre boton shadcn (--primary)", v("ring"), v("primary"), C)
  add(tema, "Texto de boton shadcn (--primary-foreground) sobre --primary", v("primary-foreground"), v("primary"), T)
  add(tema, "Texto shadcn de marca (--primary) sobre --background", v("primary"), v("background"), T)
  add(tema, "Texto shadcn de marca (--primary) sobre --card", v("primary"), v("card"), T)
  add(tema, "Texto shadcn de marca (--primary) sobre --muted", v("primary"), v("muted"), T)
  add(tema, "Contorno de foco real del sitio (index.css, --foreground) sobre --background", v("foreground"), v("background"), C)
  add(tema, "Contorno de foco real del sitio (--foreground) sobre boton shadcn (--primary)", v("foreground"), v("primary"), C)
  add(tema, "Contorno de foco real del sitio (--foreground) sobre boton Untitled (brand-solid)", v("foreground"), v("color-bg-brand-solid"), C)
  add(tema, "Texto primary_on-brand sobre bg-brand-section", v("color-text-primary_on-brand"), v("color-bg-brand-section"), T)
  add(tema, "Texto secondary_on-brand sobre bg-brand-section", v("color-text-secondary_on-brand"), v("color-bg-brand-section"), T)
  add(tema, "Texto primary_on-brand sobre bg-brand-section_subtle", v("color-text-primary_on-brand"), v("color-bg-brand-section_subtle"), T)
  add(tema, "Insignia utility-brand-700 sobre utility-brand-50", v("color-utility-brand-700"), v("color-utility-brand-50"), T)
  add(tema, "Insignia utility-brand-600 sobre utility-brand-50", v("color-utility-brand-600"), v("color-utility-brand-50"), T)
  add(tema, "Insignia utility-brand-700 sobre bg-primary", v("color-utility-brand-700"), v("color-bg-primary"), T)
  add(tema, "Referencia: bg-primary de Untitled vs --background de shadcn (misma superficie?)", v("color-bg-primary"), v("background"), 0)
}
for (const tema of ["claro", "oscuro"]) {
  add(tema, "Informativo (neutro, no marca): border-primary de Untitled sobre bg-primary", v("color-border-primary"), v("color-bg-primary"), C)
  add(tema, "Informativo (neutro, no marca): --input de shadcn sobre --background", v("input"), v("background"), C)
  add(tema, "Informativo (neutro, no marca): --border de shadcn sobre --background", v("border"), v("background"), C)
}
for (const tema of ["claro", "oscuro"]) {
  for (const n of [500, 600, 700, 800, 900]) {
    add(tema, `Referencia: brand-${n} sobre blanco`, v(`color-brand-${n}`), "#ffffff", 0)
    add(tema, `Referencia: brand-${n} sobre neutral-950 (fondo oscuro real, --background)`, v(`color-brand-${n}`), v("color-neutral-950"), 0)
    add(tema, `Referencia: brand-${n} sobre rgb(12 14 18) (valor citado en theme.css)`, v(`color-brand-${n}`), "rgb(12 14 18)", 0)
  }
}
add("claro", "Referencia: brand-700 sobre brand-50", v("color-brand-700"), v("color-brand-50"), 0)
add("claro", "Referencia: brand-600 sobre brand-50", v("color-brand-600"), v("color-brand-50"), 0)
add("claro", "Referencia: brand-600 sobre neutral-100", v("color-brand-600"), v("color-neutral-100"), 0)
add("claro", "Referencia: brand-25 sobre brand-700", v("color-brand-25"), v("color-brand-700"), 0)
add("claro", "Referencia: brand-50 sobre brand-700", v("color-brand-50"), v("color-brand-700"), 0)
add("claro", "Referencia: brand-200 sobre brand-700", v("color-brand-200"), v("color-brand-700"), 0)
add("oscuro", "Referencia: brand-600 sobre neutral-900 (superficie)", v("color-brand-600"), v("color-neutral-900"), 0)
add("oscuro", "Referencia: brand-500 sobre neutral-950", v("color-brand-500"), v("color-neutral-950"), 0)
add("oscuro", "Referencia: neutral-100 sobre brand-700", v("color-neutral-100"), v("color-brand-700"), 0)
add("oscuro", "Referencia: neutral-300 sobre brand-700", v("color-neutral-300"), v("color-brand-700"), 0)
add("oscuro", "Referencia: neutral-50 sobre brand-700", v("color-neutral-50"), v("color-brand-700"), 0)


for (const tema of ["claro", "oscuro"]) {
  add(tema, "Texto de marca terciario sobre bg-secondary", v("color-text-brand-tertiary"), v("color-bg-secondary"), T)
  add(tema, "Texto de marca terciario sobre bg-tertiary", v("color-text-brand-tertiary"), v("color-bg-tertiary"), T)
  add(tema, "Texto de marca terciario sobre bg-brand-primary", v("color-text-brand-tertiary"), v("color-bg-brand-primary"), T)
  add(tema, "Texto de marca terciario sobre bg-brand-secondary", v("color-text-brand-tertiary"), v("color-bg-brand-secondary"), T)
  add(tema, "Texto de marca secundario hover sobre bg-secondary", v("color-text-brand-secondary_hover"), v("color-bg-secondary"), T)
  add(tema, "Texto de marca secundario hover sobre bg-tertiary", v("color-text-brand-secondary_hover"), v("color-bg-tertiary"), T)
  add(tema, "Texto de marca secundario hover sobre bg-brand-primary", v("color-text-brand-secondary_hover"), v("color-bg-brand-primary"), T)
  add(tema, "Texto de marca secundario hover sobre bg-brand-secondary", v("color-text-brand-secondary_hover"), v("color-bg-brand-secondary"), T)
  add(tema, "Texto de marca primario sobre bg-brand-primary", v("color-text-brand-primary"), v("color-bg-brand-primary"), T)
  add(tema, "Texto de marca primario sobre bg-brand-secondary", v("color-text-brand-primary"), v("color-bg-brand-secondary"), T)
  add(tema, "Icono de marca (fg-brand-primary) sobre bg-brand-secondary", v("color-fg-brand-primary"), v("color-bg-brand-secondary"), C)
  add(tema, "Icono de marca (fg-brand-primary) sobre bg-secondary", v("color-fg-brand-primary"), v("color-bg-secondary"), C)
  add(tema, "Borde de marca sobre bg-secondary", v("color-border-brand"), v("color-bg-secondary"), C)
  add(tema, "Anillo de foco Untitled sobre bg-brand-primary", v("color-focus-ring"), v("color-bg-brand-primary"), C)
}
// Pares utility-brand sueltos (documentados como no usados)
for (const n of [400, 500, 600]) add("oscuro", `utility-brand-${n} sobre brand-800`, v(`color-utility-brand-${n}`), v("color-brand-800"), 0)
add("oscuro", "Referencia: bg-brand-primary resuelto vs brand-950", v("color-bg-brand-primary"), v("color-brand-950"), 0)
add("oscuro", "Referencia: bg-brand-secondary resuelto vs brand-900", v("color-bg-brand-secondary"), v("color-brand-900"), 0)
add("claro", "Referencia: bg-brand-secondary resuelto vs brand-50", v("color-bg-brand-secondary"), v("color-brand-50"), 0)

// Tailwind 4 solo emite en el CSS del build las variables de tema que alguna clase usa.
// Para las demas (noEmitido) se resuelve la cadena var() leyendo theme.css.
const themeTxt = fs.readFileSync(process.env.THEME_CSS ?? "src/styles/theme.css", "utf8")
const THEME = process.env.THEME_CSS ? fs.readFileSync(process.env.THEME_CSS, "utf8") : themeTxt
const iDark = THEME.indexOf("\n    .dark {")
const mapa = (txt) => Object.fromEntries([...txt.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim().replace(/\s*\/\*.*$/, "")]))
const claroMap = mapa(THEME.slice(0, iDark))
const oscuroMap = { ...claroMap, ...mapa(THEME.slice(iDark)) }
function cadena(expr, tema) {
  const M = tema === "oscuro" ? oscuroMap : claroMap
  for (let i = 0; i < 10; i++) {
    const m = /^var\((--[\w-]+)\)$/.exec(expr)
    if (!m || !(m[1] in M)) return expr
    expr = M[m[1]]
  }
  return expr
}
const filas = []
for (const tema of ["claro", "oscuro"]) {
  const ps = pares.filter((p) => p.tema === tema)
  const exprs = [...new Set(ps.flatMap((p) => [p.fg, p.bg]))]
  let val = await resolver(tema, exprs)
  const faltan = exprs.filter((e) => val[e].noEmitido)
  const alt = {}
  for (const e of faltan) alt[e] = cadena(e, tema)
  const val2 = faltan.length ? await resolver(tema, [...new Set(Object.values(alt))]) : {}
  for (const e of faltan) { const x = val2[alt[e]]; val[e] = { ...x, noEmitido: true, estatico: alt[e] } }
  for (const p of ps) {
    let f = val[p.fg]
    const b = val[p.bg]
    // Si el primer plano es translucido se compone sobre el fondo (el fondo debe ser opaco).
    if (f.a < 1) f = { ...f, r: Math.round(f.r * f.a + b.r * (1 - f.a)), g: Math.round(f.g * f.a + b.g * (1 - f.a)), b: Math.round(f.b * f.a + b.b * (1 - f.a)), compuesto: true }
    const ratio = cr(f, b)
    const estado = p.min >= 3 ? (ratio >= p.min ? "OK" : "BAJO") : "ref"
    filas.push({ ...p, f: hex(f), b: hex(b), fa: f.compuesto ? 1 : f.a, ba: b.a, ratio, estado, noEmitido: !!(f.noEmitido || b.noEmitido) })
  }
}
await browser.close()

const md = [
  "# Contrastes medidos (WCAG 2.x) en el sitio construido",
  "",
  "Valores resueltos por el navegador (Chrome de puppeteer) desde theme.css e index.css del commit evaluado. Minimos: 4.5 texto, 3 componentes y foco. `ref` = par de referencia sin minimo propio. `BAJO` = no llega al minimo.",
  "",
  "| Tema | Par | Primer plano | Fondo | Contraste | Minimo | Estado |",
  "| --- | --- | --- | --- | --- | --- | --- |",
  ...filas.map(
    (r) =>
      `| ${r.tema} | ${r.desc} | ${r.f}${r.fa < 1 ? ` (alfa ${r.fa.toFixed(2)})` : ""} | ${r.b}${r.ba < 1 ? ` (alfa ${r.ba.toFixed(2)})` : ""} | ${r.ratio.toFixed(2)} | ${r.min >= 3 ? r.min : "-"} | ${r.estado}${r.noEmitido ? " (token no emitido en el build: resuelto desde theme.css)" : ""} |`,
  ),
]
const dir = new URL(".", import.meta.url).pathname
fs.writeFileSync(dir + "contrastes.md", md.join("\n") + "\n")
fs.writeFileSync(dir + "contrastes.json", JSON.stringify(filas, null, 1))
console.log(md.join("\n"))
