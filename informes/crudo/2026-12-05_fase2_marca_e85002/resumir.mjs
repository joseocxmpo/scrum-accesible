import fs from "node:fs"
const dir = process.argv[2]
const rutas = ["/", "/marco", "/roles", "/roles/product-owner", "/roles/developers", "/roles/scrum-master", "/agentes", "/como-se-usa", "/instalacion", "/no-existe"]
const nom = (r) => r.replace(/^\/$/, "inicio").replace(/^\//, "").replace(/\//g, "_")
const out = []
for (const tema of ["claro", "oscuro"]) {
  let axe = []
  try { axe = JSON.parse(fs.readFileSync(`${dir}/axe-${tema}.json`, "utf8")) } catch (e) { out.push(`axe-${tema}: sin json (${e.message})`) }
  for (const r of rutas) {
    const e = axe.find((x) => (x.url ?? "").replace("?tema=" + tema, "").replace(/^https?:\/\/localhost:\d+/, "") === (r === "/" ? "/" : r) || (x.url ?? "").endsWith(r + "?tema=" + tema))
    let p = null
    try { p = JSON.parse(fs.readFileSync(`${dir}/pa11y-${tema}-${nom(r)}.json`, "utf8")) } catch {}
    const viol = e ? e.violations.length : "?"
    const inc = e ? e.incomplete.length : "?"
    const pe = p ? p.filter((i) => i.type === "error") : []
    const pw = p ? p.filter((i) => i.type === "warning").length : "?"
    const pr = p ? [...new Set(pe.map((i) => i.code.split(".").slice(-1)[0] + ":" + i.code.slice(0, 30)))].length : 0
    out.push(`${tema}\t${r}\taxe_viol=${viol}\taxe_inc=${inc}\tpa11y_err=${pe.length}\tpa11y_warn=${pw}`)
  }
}
console.log(out.join("\n"))
