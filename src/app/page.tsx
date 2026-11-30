import { figures, founder, labWork, partnerWork, record, type Work } from "@/data/site";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#record", label: "Record" },
  { href: "#lab", label: "The lab" },
  { href: "#contact", label: "Contact" },
];

function Wordmark() {
  return (
    <a href="#top" className="group inline-flex items-baseline gap-2.5" aria-label="Acachete Labs, home">
      <span aria-hidden className="inline-block size-[9px] translate-y-[-1px] bg-mark" />
      <span className="font-serif text-[1.35rem] leading-none tracking-[-0.01em]">Acachete Labs</span>
    </a>
  );
}

function Arrow() {
  return (
    <svg aria-hidden width="9" height="9" viewBox="0 0 9 9" className="ml-1 inline-block translate-y-[-1px]">
      <path d="M1 8 8 1M3 1h5v5" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function SectionHead({ n, title, children }: { n: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-5 border-t border-ink pt-6 pb-12 md:pb-16">
      <p className="eyebrow col-span-12 md:col-span-2">§ {n}</p>
      <h2 className="col-span-12 font-serif text-[2.1rem] leading-[1.05] tracking-[-0.015em] md:col-span-5 md:text-[2.75rem]">
        {title}
      </h2>
      {children ? (
        <div className="col-span-12 max-w-[34rem] text-[15px] leading-relaxed text-ink-2 md:col-span-5">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function WorkRow({ work, index }: { work: Work; index: number }) {
  return (
    <li className="row grid grid-cols-12 gap-x-6 gap-y-3 border-t border-rule py-8 md:py-10">
      <p className="eyebrow tabular col-span-2 pt-2.5">{String(index + 1).padStart(2, "0")}</p>
      <div className="col-span-10 md:col-span-3">
        <h3 className="font-serif text-[1.75rem] leading-[1.1] tracking-[-0.01em] md:text-[2rem]">{work.name}</h3>
        <p className="eyebrow mt-2">{work.domain}</p>
      </div>
      <div className="col-span-12 md:col-span-4">
        <p className="text-[15px] leading-[1.65] text-ink-2">{work.summary}</p>
        {work.note ? <p className="tabular mt-3 font-mono text-[12px] text-ink">{work.note}</p> : null}
        <p className="mt-3 font-mono text-[11.5px] text-ink-3">{work.stack.join(" / ")}</p>
      </div>
      <div className="col-span-12 flex flex-col gap-4 md:col-span-3 md:items-end md:text-right">
        {work.recognition ? (
          <p className="flex items-start gap-2 font-serif text-[1.02rem] italic leading-snug md:justify-end">
            <span aria-hidden className="mt-[0.55em] inline-block size-[5px] shrink-0 bg-mark" />
            {work.recognition}
          </p>
        ) : null}
        <p className="flex gap-5 text-[13px] font-medium">
          {work.live ? (
            <a className="link" href={work.live} target="_blank" rel="noreferrer">
              Visit<Arrow />
            </a>
          ) : null}
          {work.source ? (
            <a className="link" href={work.source} target="_blank" rel="noreferrer">
              Source<Arrow />
            </a>
          ) : null}
        </p>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <div id="top" className="mx-auto max-w-[1360px] px-5 md:px-10">
      <header className="flex items-center justify-between gap-6 py-6">
        <Wordmark />
        <p className="eyebrow hidden lg:block">Software laboratory · {founder.location}</p>
        <nav aria-label="Sections" className="hidden gap-7 text-[13px] sm:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="link text-[13px] sm:hidden">
          Contact
        </a>
      </header>

      <main>
        <section className="grid grid-cols-12 gap-x-6 pt-20 pb-20 md:pt-32 md:pb-28">
          <p className="eyebrow rise col-span-12 mb-8 md:col-span-2 md:mb-0 md:pt-4">Est. 2025</p>
          <h1
            className="rise col-span-12 font-serif text-[clamp(2.6rem,6.6vw,6.4rem)] leading-[0.98] tracking-[-0.025em] md:col-span-10"
            style={{ animationDelay: "60ms" }}
          >
            Open-source infrastructure for the problems that{" "}
            <em className="text-ink-2">don’t have good tooling yet.</em>
          </h1>
          <p
            className="rise col-span-12 mt-10 max-w-[36rem] text-[17px] leading-[1.6] text-ink-2 md:col-span-6 md:col-start-3 md:mt-14"
            style={{ animationDelay: "160ms" }}
          >
            Acachete Labs is a software laboratory working where blockchain, zero-knowledge
            cryptography, and AI meet. Every project is open source, maintained in public, and
            written for other developers to build on.
          </p>
        </section>

        <section aria-label="The lab in figures" className="grid grid-cols-2 border-t border-ink md:grid-cols-4">
          {figures.map((f, i) => (
            <div
              key={f.label}
              className={`py-8 pr-6 md:py-10 ${i % 2 === 1 ? "border-l border-rule pl-5 md:pl-6" : ""} ${
                i === 2 ? "border-t border-rule md:border-t-0 md:border-l md:pl-6" : ""
              } ${i === 3 ? "border-t border-rule md:border-t-0" : ""}`}
            >
              <p className="tabular font-serif text-[2.75rem] leading-none tracking-[-0.02em] md:text-[4rem]">
                {f.value}
              </p>
              <p className="mt-3 max-w-[14rem] text-[13px] leading-snug text-ink-3">{f.label}</p>
            </div>
          ))}
        </section>

        <section id="work" className="scroll-mt-6 pt-28 md:pt-40">
          <SectionHead n="01" title="Index of work">
            Ten projects across developer tooling, real-world assets, zero-knowledge, and AI
            infrastructure. Numbers are taken from the public repositories.
          </SectionHead>
          <ol className="border-b border-rule">
            {labWork.map((w, i) => (
              <WorkRow key={w.name} work={w} index={i} />
            ))}
          </ol>
        </section>

        <section className="pt-24 md:pt-32">
          <SectionHead n="02" title="With partners">
            Companies and protocols the founder built with other teams.
          </SectionHead>
          <ol className="border-b border-rule">
            {partnerWork.map((w, i) => (
              <WorkRow key={w.name} work={w} index={i} />
            ))}
          </ol>
        </section>

        <section id="record" className="scroll-mt-6 pt-28 md:pt-40">
          <SectionHead n="03" title="Record">
            Awards, placements, and selections, stated as they were given.
          </SectionHead>
          <ul className="border-b border-rule">
            {record.map((r) => (
              <li key={r.title} className="row grid grid-cols-12 gap-x-6 gap-y-1 border-t border-rule py-5 md:py-6">
                <p className="eyebrow tabular col-span-12 md:col-span-2 md:pt-1.5">{r.year}</p>
                <p className="col-span-12 font-serif text-[1.3rem] leading-snug md:col-span-6 md:text-[1.5rem]">
                  {r.title}
                </p>
                <p className="col-span-12 text-[14px] text-ink-3 md:col-span-4 md:pt-1.5 md:text-right">{r.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="lab" className="scroll-mt-6 pt-28 md:pt-40">
          <SectionHead n="04" title="How the lab works" />
          <div className="grid grid-cols-12 gap-x-6 gap-y-14">
            <ol className="col-span-12 grid gap-10 md:col-span-7 md:col-start-3">
              {[
                [
                  "Open by default.",
                  "Every project ships with its source. Forks and outside contributors are how the work gets tested, and more than 380 people have contributed so far.",
                ],
                [
                  "Funded in public.",
                  "Support comes through open, merit-based programs: the Stellar Community Fund, Drips, and Stellar Instawards.",
                ],
                [
                  "Built to be handed over.",
                  "Tools are documented and maintained so another developer can pick them up without asking for help.",
                ],
              ].map(([lead, body], i) => (
                <li key={lead} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span className="eyebrow tabular pt-2">{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-serif text-[1.45rem] leading-[1.35] md:text-[1.7rem]">
                    {lead} <span className="text-ink-2">{body}</span>
                  </p>
                </li>
              ))}
            </ol>

            <div className="col-span-12 grid grid-cols-12 gap-x-6 border-t border-rule pt-10 md:col-span-10 md:col-start-3">
              <p className="eyebrow col-span-12 mb-4 md:col-span-3 md:mb-0">Founder</p>
              <div className="col-span-12 max-w-[38rem] text-[15px] leading-[1.7] text-ink-2 md:col-span-9">
                <p>
                  The lab is run by <span className="text-ink">{founder.name}</span>, a software engineer
                  in Cartago, Costa Rica. He is a Stellar Ambassador (Tier 4), was selected as a Stellar
                  Fellow for the quality of his open-source work, and co-founded Writz Protocol and
                  Revolutionary Farmers.
                </p>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-ink">
                  <a className="link" href={founder.github} target="_blank" rel="noreferrer">
                    GitHub<Arrow />
                  </a>
                  <a className="link" href={founder.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn<Arrow />
                  </a>
                  <a className="link" href={founder.x} target="_blank" rel="noreferrer">
                    X<Arrow />
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-6 pt-28 pb-24 md:pt-40 md:pb-32">
          <div className="grid grid-cols-12 gap-x-6 border-t border-ink pt-6">
            <p className="eyebrow col-span-12 mb-10 md:col-span-2">§ 05</p>
            <div className="col-span-12 md:col-span-10">
              <h2 className="font-serif text-[clamp(2.4rem,5.4vw,5rem)] leading-[1] tracking-[-0.02em]">
                Building something that needs this kind of work?
              </h2>
              <a
                href={`mailto:${founder.email}`}
                className="link mt-10 inline-block font-serif text-[1.35rem] italic text-mark md:text-[1.75rem]"
              >
                {founder.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-3 border-t border-rule py-8 text-[12px] text-ink-3 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Acachete Labs · {founder.location}</p>
        <p className="flex gap-5">
          <a className="link" href="/llms.txt">
            llms.txt
          </a>
          <a className="link" href={founder.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
