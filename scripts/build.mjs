import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { build } from "vite"

// Keep the React renderer out of the directory uploaded to static hosts.
const mode = process.argv[2] || "production"
const renderer = resolve("node_modules/.vite/joxdb-ssg")
await build({
  mode,
  build: {
    ssr: "src/render.tsx",
    outDir: renderer,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
})
const { pages, renderPage } = await import(pathToFileURL(join(renderer, "render.mjs")))
await build({ mode })
const template = await readFile("dist/index.html", "utf8")
for (const route of Object.keys(pages)) {
  const file = join("dist", route.endsWith(".html") ? route : route + "index.html")
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, renderPage(template, route))
  console.log("Generated", file)
}
