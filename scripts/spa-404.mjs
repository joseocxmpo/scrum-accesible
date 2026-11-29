// GitHub Pages sirve 404.html para rutas desconocidas. Copiarlo de index.html
// permite que BrowserRouter resuelva rutas como /scrum-accesible/marco al recargar.
import { copyFileSync } from "node:fs"
copyFileSync("dist/index.html", "dist/404.html")
console.log("dist/404.html creado")
