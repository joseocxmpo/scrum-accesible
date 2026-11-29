# Comandos de axe-core y pa11y verificados

Fecha: 2026-11-29. Entorno: macOS 26.5.2, Node 26.13.1, npm 11.20.0, Google Chrome 158.0.8127.37.
Verificados contra este sitio servido en local (`npx vite preview --port 4173`). La skill `verificacion-accesibilidad` y `agente-developers.md` ya los incorporan (paso 3), con la marca "verificado el 2026-11-29 en macOS; puede variar según la versión de Chrome". Antes de usarlos en los equipos piloto, verifícalos en su entorno.

Ningún resultado limpio de estas herramientas significa conformidad: falta la revisión manual.

## axe-core: @axe-core/cli 4.14.1

| Comando | Resultado |
| --- | --- |
| `npx @axe-core/cli <url>` (el de la skill) | **No funcionó.** El paquete trae chromedriver 154 y Chrome instalado es 158; axe se detiene y pide versiones que coincidan. |
| `npx @puppeteer/browsers install chromedriver@<versión de Chrome> --path <carpeta>` | Funcionó. Descarga el chromedriver de la misma versión que Chrome (aquí 158.0.8127.37). |
| `npx @axe-core/cli <url> --chromedriver-path <ruta/al/chromedriver>` | **Funcionó.** |
| `npx @axe-core/cli <url> --chromedriver-path <ruta> --exit` | Funcionó (salió con código 0, sin violaciones). Según `--help`, sale con código 1 si hay violaciones; ese caso no se probó. |
| `npx @axe-core/cli <url1> <url2> ... --chromedriver-path <ruta> --load-delay 1000 --save resultado.json --dir <carpeta>` | Funcionó. Varias URL separadas por espacios; `--load-delay` espera a que React pinte. |
| `npx @axe-core/cli "<url1>,<url2>"` (URL separadas por coma, sin espacio) | **No funciona como se espera:** lo trata como una sola URL y reporta 0 violaciones de una página inexistente. Evítalo. |

Alternativa que sugiere el propio axe y que no se probó: `npx browser-driver-manager install chrome`.

## pa11y 10.0.0

| Comando | Resultado |
| --- | --- |
| `npx pa11y <url>` (el de la skill) | **Funcionó tal cual.** Usa HTML_CodeSniffer, estándar WCAG2AA, y muestra solo errores. Necesita que puppeteer haya descargado su navegador (en este repo se aprobó su script de instalación: `npm install-scripts approve puppeteer`). |
| `npx pa11y --standard WCAG2AA --runner axe --runner htmlcs <url>` | Funcionó. Corre los dos motores. |
| `npx pa11y --standard WCAG2AA --runner axe --runner htmlcs --include-warnings --reporter json <url>` | Funcionó. Incluye advertencias que requieren juicio humano; salida JSON para adjuntar al registro C4. |

## Texto propuesto para la skill (ya incorporado en la versión actual de la skill)

```
- `npx @axe-core/cli <url> --chromedriver-path <ruta/al/chromedriver>` (verificado 2026-11-29 con 4.14.1; chromedriver debe tener la misma versión que Chrome: `npx @puppeteer/browsers install chromedriver@<versión>`).
- `npx pa11y <url>` (verificado 2026-11-29 con 10.0.0; para usar también axe: `--runner axe --runner htmlcs`).
```

Los archivos de `public/descargas/` no se modificaron: siguen idénticos a `propuestas_skills/` del repo de la tesis.
