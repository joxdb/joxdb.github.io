import { ArrowUpRight, Github, Menu, Moon, Sun, X } from "lucide-react"

const base = import.meta.env.BASE_URL

export default function Navbar({ home, history }: { home: boolean; history: boolean }) {
  const links = (
    <>
      <a
        href={home ? "#overview" : base}
        data-section={home || undefined}
        aria-current={home ? "location" : undefined}
      >
        Overview
      </a>
      <a href={base + "#features"} data-section={home || undefined}>
        Features
      </a>
      <a href={base + "history/"} aria-current={history ? "page" : undefined}>
        History
      </a>
      <a href={base + "#developer"} data-section={home || undefined}>
        Developer
      </a>
      <a href={base + "#faq"} data-section={home || undefined}>
        FAQ
      </a>
      <a href="https://joxdb.gitbook.io">
        Docs <ArrowUpRight aria-hidden size={15} />
      </a>
    </>
  )
  return (
    <header className="site-header">
      <nav className="wrap bar" aria-label="Main">
        <a className="brand" href={base}>
          <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden>
            <g fill="var(--pink)">
              <circle cx="5" cy="5" r="4.25" />
              <circle cx="35" cy="5" r="4.25" />
              <circle cx="5" cy="35" r="4.25" />
              <circle cx="35" cy="35" r="4.25" />
            </g>
            <g fill="var(--blue)">
              <path stroke="var(--blue)" strokeWidth="2.3" d="M20 5v30M5 20h30" />
              <circle cx="20" cy="5" r="4.25" />
              <circle cx="20" cy="35" r="4.25" />
              <circle cx="5" cy="20" r="4.25" />
              <circle cx="35" cy="20" r="4.25" />
            </g>
          </svg>
          JoxDB
        </a>
        <div className="desktop-links">{links}</div>
        <div className="tools">
          <button id="theme" className="icon-button" hidden type="button">
            <span className="in-dark">
              <Sun size={20} aria-hidden />
              <span className="sr-only">Use light theme</span>
            </span>
            <span className="in-light">
              <Moon size={20} aria-hidden />
              <span className="sr-only">Use dark theme</span>
            </span>
          </button>
          <a
            className="button outline github"
            href="https://github.com/saksham-joshi/JoxDB"
            aria-label="JoxDB on GitHub"
          >
            <Github aria-hidden size={18} />
            <span>GitHub</span>
          </a>
          <details className="mobile-menu">
            <summary className="icon-button" aria-label="Navigation menu">
              <Menu aria-hidden />
              <X aria-hidden />
            </summary>
            <div>{links}</div>
          </details>
        </div>
      </nav>
    </header>
  )
}
