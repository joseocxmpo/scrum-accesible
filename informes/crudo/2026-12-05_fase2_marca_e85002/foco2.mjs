import puppeteer from "puppeteer"
const b = await puppeteer.launch(); const p = await b.newPage()
for (const tema of ["claro", "oscuro"]) {
  await p.goto(`http://localhost:4174/instalacion?tema=${tema}`, { waitUntil: "networkidle0" })
  await p.keyboard.press("Tab"); await p.keyboard.press("Tab"); await p.keyboard.press("Tab")
  await new Promise(r => setTimeout(r, 800))
  console.log(tema, await p.evaluate(() => { const e = document.activeElement, c = getComputedStyle(e); return `${e.tagName} "${e.textContent.trim()}" outline=${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor} focus-visible=${e.matches(":focus-visible")}` }))
}
await b.close()
