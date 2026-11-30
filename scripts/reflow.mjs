// Comprobación complementaria (no sustituye la revisión manual):
// a 320 px de ancho, ¿hay scroll horizontal de página? ¿hay objetivos interactivos de menos de 24x24 px?
import puppeteer from "puppeteer"
const BASE = process.argv[2] ?? "http://localhost:4173"
const RUTAS = ["/", "/marco", "/roles", "/roles/product-owner", "/roles/developers", "/roles/scrum-master", "/agentes", "/como-se-usa", "/instalacion", "/no-existe"]
const browser = await puppeteer.launch()
const page = await browser.newPage()
await page.setViewport({ width: 320, height: 640 })
let fallos = 0
for (const tema of ["claro", "oscuro"]) {
  for (const r of RUTAS) {
    await page.goto(`${BASE}${r}?tema=${tema}`, { waitUntil: "networkidle0" })
    const res = await page.evaluate(() => {
      const doc = document.documentElement
      const scroll = doc.scrollWidth > doc.clientWidth
      const pequeños = [...document.querySelectorAll("a[href], button, select, summary, [tabindex='0']")]
        .filter((el) => {
          const b = el.getBoundingClientRect()
          if (b.width === 0 && b.height === 0) return false // oculto (p. ej. enlace de salto)
          // Excepción: enlaces dentro de un párrafo de texto
          if (el.tagName === "A" && el.closest("p")) return false
          return b.width < 24 || b.height < 24
        })
        .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`)
      return { scroll, sw: doc.scrollWidth, cw: doc.clientWidth, pequeños }
    })
    const ok = !res.scroll && res.pequeños.length === 0
    if (!ok) fallos++
    console.log(`${ok ? "OK " : "REV"} ${tema} ${r} scrollHorizontal=${res.scroll} (${res.sw}/${res.cw}) objetivos<24px=${res.pequeños.length}${res.pequeños.length ? " " + JSON.stringify(res.pequeños) : ""}`)
  }
}
await browser.close()
process.exit(fallos ? 1 : 0)
