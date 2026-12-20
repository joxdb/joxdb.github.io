import { ArrowRight, Github, Globe2, Linkedin, Mail } from "lucide-react"

export default function DeveloperSection() {
  return (
    <section className="developer wrap" id="developer">
      <img
        alt="Saksham Joshi"
        src={import.meta.env.BASE_URL + "saksham-joshi.webp"}
        width="208"
        height="208"
        loading="lazy"
      />
      <div>
        <span className="eyebrow">Meet the developer</span>
        <h2>Saksham Joshi</h2>
        <p>
          I built a programming language called <a href="https://sronlang.github.io">SRON</a>. For
          my next project, I wanted to find out what it takes to write a database from scratch.
        </p>
        <a className="more" href={import.meta.env.BASE_URL + "history/"}>
          How I started JoxDB <ArrowRight aria-hidden size={18} />
        </a>
      </div>
      <div className="socials">
        <a href="https://sakshamjoshi.vercel.app">
          <Globe2 aria-hidden size={18} />
          Website
        </a>
        <a href="https://github.com/saksham-joshi">
          <Github aria-hidden size={18} />
          GitHub
        </a>
        <a href="https://linkedin.com/in/sakshamjoshi27">
          <Linkedin aria-hidden size={18} />
          LinkedIn
        </a>
        <a href="mailto:social.sakshamjoshi@gmail.com">
          <Mail aria-hidden size={18} />
          Email
        </a>
      </div>
    </section>
  )
}
