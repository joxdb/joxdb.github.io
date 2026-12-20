import { Braces, Layers3, MemoryStick } from "lucide-react"

const features = [
  {
    icon: MemoryStick,
    title: "In-memory storage",
    text: "JoxDB keeps data in RAM. Its design focuses on fast access and a small memory footprint.",
  },
  {
    icon: Braces,
    title: "Jox Query Language",
    text: "JQL is the language built into JoxDB. It has its own engine, data types and built-in functions.",
  },
  {
    icon: Layers3,
    title: "Modular C core",
    text: "The database runs on a single thread. Separate modules handle the query engine and command-line interface.",
  },
]

export default function FeatureSection() {
  return (
    <section className="wrap features" id="features">
      <h2 className="section-title">
        Inside <span>JoxDB</span>
      </h2>
      <div className="feature-grid">
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <Icon size={34} strokeWidth={1.65} aria-hidden />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
