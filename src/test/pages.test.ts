import { describe, it, expect } from "vitest"
import { renderPage } from "../render"

function page(path: string) {
  const html = renderPage(
    "<!doctype html><head><!--page-head--></head><body><!--page-content--></body>",
    path
  )
  return new DOMParser().parseFromString(html, "text/html")
}

describe("static pages", () => {
  it("includes the project status and links to the story without running client code", () => {
    const home = page("")
    expect(home.querySelector("h1")?.textContent).toBe("JoxDB")
    expect(home.querySelector(".status")?.textContent).toBe("In development")
    expect(home.querySelector(".actions a[href$='history/']")).toBeTruthy()
    expect(home.querySelector('a[href=""]')).toBeNull()
  })

  it("renders a complete story with a unique title and matching chapter anchors", () => {
    const story = page("history/")
    expect(story.title).not.toBe(page("").title)
    const chapters = story.querySelectorAll(".chapters a")
    expect(chapters).toHaveLength(6)
    for (const link of chapters) {
      const section = story.querySelector(link.getAttribute("href")!)
      expect(section?.querySelector("p")?.textContent).toBeTruthy()
    }
    expect(page("history").title).toBe(story.title)
    expect(page("history/index.html").title).toBe(story.title)
  })

  it("keeps the error page distinct from the overview", () => {
    expect(page("missing").title).toBe(page("404.html").title)
    expect(page("404.html").querySelector("h1")?.textContent).toBe("Page not found")
  })
})
