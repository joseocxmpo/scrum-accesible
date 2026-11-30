import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Layout } from "@/components/Layout"
import { ProveedorTema } from "@/lib/tema"
import Agentes from "@/pages/Agentes"
import Inicio from "@/pages/Inicio"
import Instalacion from "@/pages/Instalacion"
import ComoSeUsa from "@/pages/ComoSeUsa"
import Marco from "@/pages/Marco"
import NoEncontrada from "@/pages/NoEncontrada"
import { RolesIndice, RolGuia } from "@/pages/Roles"

// basename sale de `base` en vite.config.ts (BASE_PATH); en GitHub Pages es /scrum-accesible/.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/"

export default function App() {
  return (
    <ProveedorTema>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="marco" element={<Marco />} />
            <Route path="roles" element={<RolesIndice />} />
            <Route path="roles/:slug" element={<RolGuia />} />
            <Route path="agentes" element={<Agentes />} />
            <Route path="como-se-usa" element={<ComoSeUsa />} />
            <Route path="instalacion" element={<Instalacion />} />
            <Route path="*" element={<NoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProveedorTema>
  )
}
