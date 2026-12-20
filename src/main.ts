const root = document.documentElement
const theme = document.querySelector<HTMLButtonElement>("#theme")!
theme.hidden = false
theme.addEventListener("click", () => {
  root.className = root.classList.contains("dark") ? "light" : "dark"
  try {
    localStorage.setItem("theme", root.className)
  } catch {
    // Browsers may disable storage in private windows.
  }
})

const menu = document.querySelector<HTMLDetailsElement>(".mobile-menu")!
document.addEventListener("click", (event) => {
  if (
    menu.open &&
    event.target instanceof Element &&
    !event.target.closest(".mobile-menu summary")
  ) {
    menu.open = false
  }
})
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false
    menu.querySelector("summary")?.focus()
  }
})
menu.addEventListener("focusout", (event) => {
  if (event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) menu.open = false
})

// Match old download links with the current release information.
function revealAvailability() {
  const availability = document.querySelector<HTMLDetailsElement>("#download")
  if (availability && location.hash === "#download") availability.open = true
}
revealAvailability()
window.addEventListener("hashchange", revealAvailability)

// Track the visible section without running a scroll handler on every frame.
const links = document.querySelectorAll<HTMLAnchorElement>("[data-section]")
const sections = Array.from(
  new Set(Array.from(links, (link) => document.getElementById(link.hash.slice(1))!))
)
if (sections.length && "IntersectionObserver" in window) {
  function highlightSection() {
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2
    const active = atEnd
      ? sections[sections.length - 1]
      : (sections
          .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.36)
          .pop() ?? sections[0])
    for (const link of links) {
      if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location")
      else link.removeAttribute("aria-current")
    }
  }
  let observer: IntersectionObserver
  function observeSections() {
    observer?.disconnect()
    observer = new IntersectionObserver(highlightSection, {
      rootMargin: "0px 0px -" + window.innerHeight * 0.65 + "px 0px",
    })
    for (const section of sections) observer.observe(section)
  }
  observeSections()
  window.addEventListener("resize", observeSections)
  new IntersectionObserver(highlightSection, { threshold: 1 }).observe(
    document.querySelector("footer")!
  )
}
