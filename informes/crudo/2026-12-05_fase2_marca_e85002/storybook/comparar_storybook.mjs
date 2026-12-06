// Compara dos reportes JSON de vitest por story (archivo + nombre completo).
import fs from "node:fs"
const [base, nuevo] = process.argv.slice(2)
const leer = (f) => {
  const m = new Map()
  for (const t of JSON.parse(fs.readFileSync(f, "utf8")).testResults)
    for (const a of t.assertionResults) {
      const arch = t.name.split("/").pop()
      const msg = (a.failureMessages ?? []).join(" ").match(/\(([a-z-]+)\)/)?.[1] ?? ""
      m.set(`${arch} :: ${a.fullName}`, { estado: a.status, regla: msg })
    }
  return m
}
const A = leer(base), B = leer(nuevo)
let cambios = 0
for (const [k, a] of A) {
  const b = B.get(k)
  if (!b) { console.log(`FALTA en nuevo: ${k}`); cambios++ }
  else if (a.estado !== b.estado || a.regla !== b.regla) { console.log(`CAMBIO ${k}: ${a.estado}${a.regla ? "(" + a.regla + ")" : ""} -> ${b.estado}${b.regla ? "(" + b.regla + ")" : ""}`); cambios++ }
}
const nuevas = [...B].filter(([k]) => !A.has(k))
for (const [k, b] of nuevas) console.log(`NUEVA ${k}: ${b.estado}${b.regla ? "(" + b.regla + ")" : ""}`)
const cuenta = (M) => { let p = 0, f = 0; for (const v of M.values()) v.estado === "passed" ? p++ : f++; return `${M.size} stories, ${p} pasan, ${f} fallan` }
console.log(`Base: ${cuenta(A)}`)
console.log(`Nuevo: ${cuenta(B)}`)
console.log(`Stories de la base con cambio de estado o de regla: ${cambios}`)
