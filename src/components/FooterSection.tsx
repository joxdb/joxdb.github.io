import { ArrowUp } from "lucide-react"

export default function FooterSection() {
  return (
    <footer className="wrap footer">
      <span>
        © {new Date().getFullYear()} JoxDB by{" "}
        <a href="https://sakshamjoshi.vercel.app/">Saksham Joshi</a>
      </span>
      <a href="#top">
        Back to top <ArrowUp aria-hidden size={16} />
      </a>
    </footer>
  )
}
