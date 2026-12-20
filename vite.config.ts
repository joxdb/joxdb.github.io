import { readFileSync } from "node:fs"
import path from "node:path"
import { defineConfig } from "vite"

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  base: process.env.SITE_BASE?.replace(/\/*$/, "/") || "/",
  server: { host: true, port: 8080 },
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  esbuild: { jsx: "automatic" },
  plugins: [
    {
      name: "joxdb-dev-pages",
      apply: "serve",
      configurePreviewServer({ middlewares, config }) {
        // Match static hosting for extensionless links and unknown pages.
        const errorPage = readFileSync(path.join(config.build.outDir, "404.html"))
        return () => {
          middlewares.use((req, res, next) => {
            const [pathname] = (req.url || "").split("?")
            if (pathname === "/history") req.url = "/history/index.html"
            else if (
              !["/index.html", "/history/index.html"].includes(pathname) &&
              req.headers.accept?.includes("text/html")
            ) {
              res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
              res.end(errorPage)
              return
            }
            next()
          })
        }
      },
      async transformIndexHtml(html, { server, originalUrl }) {
        if (!server) return html
        const { renderPage } = await server.ssrLoadModule("/src/render.tsx")
        const url = new URL(originalUrl || "/", "http://localhost")
        return renderPage(html, url.pathname.slice(server.config.base.length))
      },
    },
  ],
}))
