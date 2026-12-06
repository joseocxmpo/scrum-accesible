import puppeteer from "puppeteer"
const b = await puppeteer.launch(); const p = await b.newPage()
for (const tema of ["claro", "oscuro"]) {
  await p.goto(`http://localhost:4174/instalacion?tema=${tema}`, { waitUntil: "networkidle0" })
  const res = []
  for (let i = 0; i < 12; i++) {
    await p.keyboard.press("Tab")
    res.push(await p.evaluate(() => { const e = document.activeElement; const c = getComputedStyle(e); const bg = c.backgroundColor; return `${e.tagName.toLowerCase()} "${(e.textContent||"").trim().slice(0,22)}" outline=${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor} bg=${bg} boxShadow=${c.boxShadow.slice(0,60)}` }))
  }
  console.log("== " + tema); console.log(res.join("\n"))
}
await b.close()
