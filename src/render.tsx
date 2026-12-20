import { renderToStaticMarkup } from "react-dom/server"
import Index from "./pages/Index"
import History from "./pages/History"
import NotFound from "./pages/NotFound"
import Navbar from "./components/Navbar"
import FooterSection from "./components/FooterSection"

export const pages = {
  "": {
    title: "JoxDB — In-memory NoSQL database",
    description:
      "Explore JoxDB, an open-source in-memory NoSQL database in development, written in C with its own query language, JQL.",
    Page: Index,
  },
  "history/": {
    title: "The story of JoxDB — Saksham Joshi",
    description:
      "Saksham Joshi retraces the path from SRON to writing a database in C, and the college project that put JoxDB to the test.",
    Page: History,
  },
  "404.html": {
    title: "Page not found — JoxDB",
    description: "Return to the JoxDB homepage.",
    Page: NotFound,
  },
}

export function renderPage(template: string, path: string) {
  const route = path.replace(/index\.html$/, "").replace(/^history$/, "history/")
  const { title, description, Page } = Object.prototype.hasOwnProperty.call(pages, route)
    ? pages[route as keyof typeof pages]
    : pages["404.html"]
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={Page === History ? "article" : "website"} />
      {Page === NotFound && <meta name="robots" content="noindex" />}
    </>
  )
  const body = renderToStaticMarkup(
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar home={Page === Index} history={Page === History} />
      <main id="main">
        <Page />
      </main>
      <FooterSection />
    </>
  )
  return template.replace("<!--page-head-->", () => head).replace("<!--page-content-->", () => body)
}
