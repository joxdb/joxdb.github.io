export default function NotFound() {
  return (
    <section className="wrap missing">
      <span className="eyebrow">404</span>
      <h1>Page not found</h1>
      <a className="button primary" href={import.meta.env.BASE_URL}>
        Back to JoxDB
      </a>
    </section>
  )
}
