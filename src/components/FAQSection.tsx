import { Plus } from "lucide-react"

const faqs = [
  [
    "Can I download JoxDB yet?",
    "JoxDB is still in development. Downloads aren’t available here yet, and there’s no confirmed release date.",
  ],
  ["Which platforms are planned?", "The current targets are 64-bit Windows and Linux."],
  [
    "Why is JoxDB written in C?",
    "Saksham wanted to practice low-level programming and work directly with the internals of a database. He tried Rust and C++ before settling on C.",
  ],
  [
    "Can I explore the source code?",
    <>
      JoxDB is open source. You can follow development in the{" "}
      <a href="https://github.com/saksham-joshi/JoxDB">GitHub repository</a> and explore the{" "}
      <a href="https://joxdb.gitbook.io">documentation</a>.
    </>,
  ],
] as const

export default function FAQSection() {
  return (
    <section className="wrap faq" id="faq">
      <h2>Frequently asked questions</h2>
      <div>
        {faqs.map(([question, answer], index) => (
          <details key={question} id={index === 0 ? "download" : undefined}>
            <summary>
              {question}
              <Plus aria-hidden size={20} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
