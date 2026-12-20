import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react"

const chapters = [
  {
    id: "name",
    date: "4 August 2025",
    title: "A name of my own",
    body: (
      <>
        <p>
          I’d just spent a long stretch building a programming language called{" "}
          <a href="https://sronlang.github.io">SRON</a>, short for Saksham Rapid Object Notation. I
          was getting bored. I wanted another project big enough to get lost in.
        </p>
        <p>
          I kept coming back to three things programmers rely on. A language, a database and an
          operating system. I’d already built a language, and an operating system wasn’t my cup of
          tea yet. That left the database.
        </p>
        <p>
          The name took a while. I played around with my surname, Joshi, until I had “Jox.” The “DB”
          part was easy. On 4 August, I started work on JoxDB.
        </p>
      </>
    ),
  },
  {
    id: "languages",
    date: "August – October 2025",
    title: "The long way to C",
    body: (
      <>
        <p>
          I wanted JoxDB to be fast and safe, so I picked Rust. There was one small problem. I’d
          never written Rust before, and my patience for learning it ran out long before my
          enthusiasm for the database did.
        </p>
        <p>
          I switched to C++. Suddenly I could get things done. A little too easily, as it turned
          out. I knew C++ so well that I could go through the motions without learning much.
        </p>
        <blockquote>For once, I wanted the work to be a little harder.</blockquote>
        <p>
          So I tried C. I wanted to brush up on low-level programming, and I gave myself very little
          to lean on besides the compiler. It was a ridiculous amount of work. It was also the most
          fun I’d had on the project.
        </p>
        <p>
          By October, assignments and attendance requirements were catching up with me. I put JoxDB
          on hold.
        </p>
      </>
    ),
  },
  {
    id: "detour",
    date: "December 2025 – January 2026",
    title: "Back to an old friend",
    body: (
      <>
        <p>
          In early December, I found myself thinking about the places where SRON slowed down.
          Working on JoxDB in C had given me a few ideas. I rewrote parts of SRON and got it running
          on Linux, too.
        </p>
        <p>
          On 3 January 2026, I released SRON 2.3. I thought that would be my last big release for
          the language. It felt like time to come back to JoxDB.
        </p>
        <p>
          Then I looked at my résumé. I wanted some experience building a full-stack project with
          AI, so my friend Subham Tiwari and I started working on{" "}
          <a href="https://senti-vox.vercel.app">Senti-Vox</a>. The database would have to wait a
          little longer.
        </p>
      </>
    ),
  },
  {
    id: "deadline",
    date: "March – April 2026",
    title: "Two months for a database",
    body: (
      <>
        <p>
          In March, a message landed in our college WhatsApp groups. Everyone had to submit a
          mini-project in May. We’d each get a mentor. I finally had a reason to make time for JoxDB
          again.
        </p>
        <p>
          My mentor initially turned down the idea. When I explained what I wanted to build, he
          agreed on one condition. He wanted to access the database remotely, from anywhere.
        </p>
        <p>
          That meant a dedicated server and a protocol, on top of the database itself. In C. In two
          months. I’d picked this project because I wanted to enjoy figuring things out for myself,
          and now I had a deadline hanging over every decision.
        </p>
        <p>
          Through March and April, I worked so hard on JoxDB that I even skipped classes. Two days
          before the report review, I had a working prototype. It still had bugs and
          vulnerabilities, but I finally had something I could show.
        </p>
      </>
    ),
  },
  {
    id: "report",
    date: "May 2026",
    title: "Fifty-seven pages",
    body: (
      <>
        <p>
          The first thing my mentor asked me to do was number every page of my report by hand. I
          found a pen, wrote in the numbers and went back, ready to show him the database.
        </p>
        <p>
          He said my 57 pages fell short of the 70-plus he expected. That was the first I’d heard of
          that requirement. He also said the report looked AI-written. I had used AI to help write
          it. I’d had two days to put it together and get the formatting right.
        </p>
        <blockquote>What I wanted him to see was the part I’d spent months writing.</blockquote>
        <p>
          When he declined to look at the project until the report was in order, I started talking.
          I told him about JQL, the language I’d built for the database. I told him about the
          hundred-plus functions, the more than fifteen data types and the thirty thousand lines of
          code I’d worked through.
        </p>
        <p>
          He signed the report. In red pen, he wrote, <q>The report is not appropriate</q>.
        </p>
        <p>
          I’d been so sure that once he saw JoxDB, he’d understand why I’d put all that time into
          it. I left angry and disappointed. He never saw it run.
        </p>
      </>
    ),
  },
  {
    id: "pause",
    date: "After exams",
    title: "A little time away",
    body: (
      <p>
        When exams were over, I decided to give myself a break. I’d come back to JoxDB when I felt
        ready. I still wanted what I’d wanted back in August, the satisfaction of figuring out how
        to build a database myself.
      </p>
    ),
  },
]

export default function History() {
  const home = import.meta.env.BASE_URL
  return (
    <article className="story">
      <header className="story-cover">
        <div className="wrap">
          <a href={home}>
            <ArrowLeft aria-hidden size={17} />
            Back to overview
          </a>
          <h1>
            The story of <span>JoxDB</span>
          </h1>
          <p>Three programming languages, a college deadline and a report I numbered by hand.</p>
          <div className="byline">
            <img src={home + "saksham-joshi.webp"} width="44" height="44" alt="" />
            Saksham Joshi
          </div>
        </div>
      </header>
      <div className="wrap story-layout">
        <nav aria-label="Chapters" className="chapters">
          <span className="eyebrow">
            <BookOpen aria-hidden size={16} />
            Chapters
          </span>
          {chapters.map(({ id, title }, index) => (
            <a
              key={id}
              href={"#" + id}
              data-section
              aria-current={index === 0 ? "location" : undefined}
            >
              <span>0{index + 1}</span>
              {title}
            </a>
          ))}
        </nav>
        <div className="narrative">
          {chapters.map(({ id, date, title, body }) => (
            <section key={id} id={id}>
              <span className="eyebrow">{date}</span>
              <h2>{title}</h2>
              {body}
            </section>
          ))}
          <a className="more" href={home + "#features"}>
            Explore JoxDB <ArrowRight aria-hidden size={18} />
          </a>
        </div>
      </div>
    </article>
  )
}
