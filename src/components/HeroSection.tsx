import { ArrowDown, BookOpen } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="hero" id="overview">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <span className="status">In development</span>
          <h1>
            Jox<span>DB</span>
          </h1>
          <p className="tagline">In-memory NoSQL database</p>
          <p className="intro">
            JoxDB is open source, built in C and powered by its own Jox Query Language (JQL).
          </p>
          <div className="actions">
            <a className="button primary" href="#features">
              Explore features <ArrowDown aria-hidden size={18} />
            </a>
            <a className="button outline" href={import.meta.env.BASE_URL + "history/"}>
              <BookOpen aria-hidden size={18} />
              Read the story
            </a>
          </div>
        </div>
        <img
          className="stack-art"
          src={import.meta.env.BASE_URL + "stack.svg"}
          width="720"
          height="560"
          alt=""
        />
      </div>
    </section>
  )
}
